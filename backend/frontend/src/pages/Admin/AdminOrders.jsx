import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllOrders } from '../../store/slices/orderSlice';
import { Package, Clock, CheckCircle, XCircle, Truck, Filter } from 'lucide-react';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { formatPrice, formatDate } from '../../lib/utils';
import { useState } from 'react';

const AdminOrders = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.orders);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    dispatch(fetchAllOrders());
  }, [dispatch]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PENDING':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case 'CONFIRMED':
        return <CheckCircle className="h-5 w-5 text-blue-600" />;
      case 'SHIPPED':
        return <Truck className="h-5 w-5 text-purple-600" />;
      case 'DELIVERED':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'CANCELLED':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Package className="h-5 w-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'CONFIRMED':
        return 'bg-blue-100 text-blue-800';
      case 'SHIPPED':
        return 'bg-purple-100 text-purple-800';
      case 'DELIVERED':
        return 'bg-green-100 text-green-800';
      case 'CANCELLED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredOrders = statusFilter === 'all' 
    ? orders 
    : orders.filter(order => order.status === statusFilter);

  const statusCounts = {
    all: orders.length,
    PENDING: orders.filter(o => o.status === 'PENDING').length,
    CONFIRMED: orders.filter(o => o.status === 'CONFIRMED').length,
    SHIPPED: orders.filter(o => o.status === 'SHIPPED').length,
    DELIVERED: orders.filter(o => o.status === 'DELIVERED').length,
    CANCELLED: orders.filter(o => o.status === 'CANCELLED').length,
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Manage Orders</h1>
          <p className="text-gray-600">View and manage all customer orders</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
          <button
            onClick={() => setStatusFilter('all')}
            className={`p-4 rounded-lg text-center transition ${
              statusFilter === 'all' ? 'bg-primary-600 text-white' : 'bg-white hover:bg-gray-50'
            }`}
          >
            <p className="text-2xl font-bold">{statusCounts.all}</p>
            <p className="text-sm">All Orders</p>
          </button>
          <button
            onClick={() => setStatusFilter('PENDING')}
            className={`p-4 rounded-lg text-center transition ${
              statusFilter === 'PENDING' ? 'bg-yellow-600 text-white' : 'bg-white hover:bg-gray-50'
            }`}
          >
            <p className="text-2xl font-bold">{statusCounts.PENDING}</p>
            <p className="text-sm">Pending</p>
          </button>
          <button
            onClick={() => setStatusFilter('CONFIRMED')}
            className={`p-4 rounded-lg text-center transition ${
              statusFilter === 'CONFIRMED' ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-50'
            }`}
          >
            <p className="text-2xl font-bold">{statusCounts.CONFIRMED}</p>
            <p className="text-sm">Confirmed</p>
          </button>
          <button
            onClick={() => setStatusFilter('SHIPPED')}
            className={`p-4 rounded-lg text-center transition ${
              statusFilter === 'SHIPPED' ? 'bg-purple-600 text-white' : 'bg-white hover:bg-gray-50'
            }`}
          >
            <p className="text-2xl font-bold">{statusCounts.SHIPPED}</p>
            <p className="text-sm">Shipped</p>
          </button>
          <button
            onClick={() => setStatusFilter('DELIVERED')}
            className={`p-4 rounded-lg text-center transition ${
              statusFilter === 'DELIVERED' ? 'bg-green-600 text-white' : 'bg-white hover:bg-gray-50'
            }`}
          >
            <p className="text-2xl font-bold">{statusCounts.DELIVERED}</p>
            <p className="text-sm">Delivered</p>
          </button>
          <button
            onClick={() => setStatusFilter('CANCELLED')}
            className={`p-4 rounded-lg text-center transition ${
              statusFilter === 'CANCELLED' ? 'bg-red-600 text-white' : 'bg-white hover:bg-gray-50'
            }`}
          >
            <p className="text-2xl font-bold">{statusCounts.CANCELLED}</p>
            <p className="text-sm">Cancelled</p>
          </button>
        </div>

        {/* Orders List */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-xl font-bold">
              {statusFilter === 'all' ? 'All Orders' : `${statusFilter} Orders`}
            </h2>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Filter className="h-4 w-4" />
              <span>Showing {filteredOrders.length} orders</span>
            </div>
          </div>

          {loading ? (
            <div className="p-8">
              <LoadingSpinner size="lg" />
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="p-16 text-center">
              <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No orders found</h3>
              <p className="text-gray-500">
                {statusFilter === 'all' 
                  ? 'No orders have been placed yet' 
                  : `No ${statusFilter.toLowerCase()} orders`}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <div key={order._id} className="p-6 hover:bg-gray-50 transition">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-lg">Order #{order._id.slice(-8)}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(order.status)}`}>
                          {getStatusIcon(order.status)}
                          <span>{order.status}</span>
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">User ID:</span> {order.userId.slice(-8)}
                        </div>
                        <div>
                          <span className="font-medium">Date:</span> {formatDate(order.createdAt)}
                        </div>
                        <div>
                          <span className="font-medium">Items:</span> {order.items.length}
                        </div>
                        <div>
                          <span className="font-medium">Total:</span> {formatPrice(order.totalAmount)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-2xl font-bold text-primary-600">
                        {formatPrice(order.totalAmount)}
                      </p>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium mb-3 text-sm text-gray-700">Order Items</h4>
                    <div className="space-y-2">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center">
                              <Package className="h-5 w-5 text-gray-500" />
                            </div>
                            <div>
                              <p className="font-medium">Product ID: {item.productId.slice(-8)}</p>
                              <p className="text-gray-600">Qty: {item.quantity} × {formatPrice(item.price)}</p>
                            </div>
                          </div>
                          <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Saga Status */}
                  {order.stockStatus && order.paymentStatus && (
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded">
                        <span className="text-gray-700">Stock Status:</span>
                        <span className={`font-medium ${
                          order.stockStatus === 'RESERVED' ? 'text-green-600' : 
                          order.stockStatus === 'FAILED' ? 'text-red-600' : 'text-yellow-600'
                        }`}>
                          {order.stockStatus}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-purple-50 rounded">
                        <span className="text-gray-700">Payment Status:</span>
                        <span className={`font-medium ${
                          order.paymentStatus === 'PROCESSED' ? 'text-green-600' : 
                          order.paymentStatus === 'FAILED' ? 'text-red-600' : 'text-yellow-600'
                        }`}>
                          {order.paymentStatus}
                        </span>
                      </div>
                    </div>
                  )}

                  {order.failureReason && (
                    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded text-sm text-red-800">
                      <span className="font-medium">Failure Reason:</span> {order.failureReason}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
