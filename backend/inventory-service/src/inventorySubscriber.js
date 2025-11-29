const { consumeMessages, publishMessage, getChannel } = require('../../shared/utils/rabbitMQ');
const Inventory = require('./models/Inventory');

const ORDER_CREATED_QUEUE = 'inventory_order_created_queue';
const STOCK_RELEASE_QUEUE = 'inventory_stock_release_queue';

/**
 * Handles the 'order.created' event.
 * Tries to reserve stock.
 */
async function handleOrderCreated(msg) {
  const channel = getChannel();
  let message;
  try {
    message = JSON.parse(msg.content.toString());
    const { orderId, items } = message;
    console.log(`[i] Received order.created event for Order ID: ${orderId}`);

    // This block should be a database transaction
    // -------------------------------------------
    let allItemsAvailable = true;
    let failureReason = '';
    
    for (const item of items) {
      const productStock = await Inventory.findOne({ productId: item.productId });
      if (!productStock || productStock.quantity < item.quantity) {
        allItemsAvailable = false;
        failureReason = `Insufficient stock for ${item.name} (${item.productId})`;
        break;
      }
    }
    // -------------------------------------------

    if (allItemsAvailable) {
      // All items are available, let's "reserve" them (decrement stock)
      // This should also be part of the transaction
      for (const item of items) {
        await Inventory.updateOne(
          { productId: item.productId },
          { $inc: { quantity: -item.quantity } }
        );
      }
      
      // Publish the success reply
      publishMessage('stock.reserved', { orderId, status: 'SUCCESS' });
      console.log(`[i] Stock reserved for Order ID: ${orderId}`);
    } else {
      // Publish the failure reply
      publishMessage('stock.reservation_failed', { orderId, status: 'FAILED', reason: failureReason });
      console.log(`[i] Stock reservation FAILED for Order ID: ${orderId}. Reason: ${failureReason}`);
    }

    // Acknowledge the message was processed
    channel.ack(msg);

  } catch (error) {
    console.error('Error reserving stock:', error, message);
    channel.nack(msg, false, false); // Don't requeue, send to dead-letter (if configured)
  }
}

/**
 * Handles compensation event 'stock.release'.
 * This is called if payment fails *after* stock was reserved.
 */
async function handleStockRelease(msg) {
  const channel = getChannel();
  let message;
  try {
    message = JSON.parse(msg.content.toString());
    const { orderId, items } = message;
    console.log(`[i] Received stock.release (compensation) for Order ID: ${orderId}`);

    // Atomically increment the stock back
    for (const item of items) {
      await Inventory.updateOne(
        { productId: item.productId },
        { $inc: { quantity: item.quantity } } // Note: +item.quantity
      );
    }
    console.log(`[i] Stock released for Order ID: ${orderId}`);
    channel.ack(msg);

  } catch (error) {
    console.error('Error releasing stock:', error, message);
    channel.nack(msg, false, false);
  }
}
 
function startInventorySubscriber() {
  // Listen for new orders
  consumeMessages(ORDER_CREATED_QUEUE, 'order.created', handleOrderCreated);
  
  // Listen for compensation (stock release) events
  consumeMessages(STOCK_RELEASE_QUEUE, 'stock.release', handleStockRelease);
}

module.exports = { startInventorySubscriber };