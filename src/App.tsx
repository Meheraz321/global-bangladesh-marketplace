import React, { useState, useEffect } from 'react';
import { ViewMode, Product, CartItem, Category, UserOrder, Review } from './types';
import { MOCK_PRODUCTS, MOCK_ORDER_HISTORY } from './data/mockData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomeView } from './components/HomeView';
import { ShopView } from './components/ShopView';
import { ProductDetailView } from './components/ProductDetailView';
import { CheckoutView } from './components/CheckoutView';
import { PaymentView } from './components/PaymentView';
import { OrderTrackingView } from './components/OrderTrackingView';
import { OrderHistoryView } from './components/OrderHistoryView';
import { AuthModal } from './components/AuthModal';
import { AiAssistantModal } from './components/AiAssistantModal';
import { AdminView } from './components/AdminView';
import { AdminPasscodeModal } from './components/AdminPasscodeModal';
import { AddProductModal } from './components/AddProductModal';
import { auth, onAuthStateChanged, signOut, User } from './lib/firebase';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('home');

  // Products State with localStorage persistence
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('sonar_bangla_products');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading products from storage:', e);
    }
    return MOCK_PRODUCTS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('sonar_bangla_products', JSON.stringify(products));
    } catch (e) {
      console.error('Error saving products to storage:', e);
    }
  }, [products]);

  // Admin Security & State
  const [isAdminActive, setIsAdminActive] = useState<boolean>(() => {
    return localStorage.getItem('sonar_bangla_admin_active') === 'true';
  });

  const [adminPasscode, setAdminPasscode] = useState<string>(() => {
    return localStorage.getItem('sonar_bangla_admin_passcode') || '1234';
  });

  useEffect(() => {
    localStorage.setItem('sonar_bangla_admin_active', String(isAdminActive));
  }, [isAdminActive]);

  useEffect(() => {
    localStorage.setItem('sonar_bangla_admin_passcode', adminPasscode);
  }, [adminPasscode]);

  // Modals state
  const [isAdminPasscodeModalOpen, setIsAdminPasscodeModalOpen] = useState(false);
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0] || MOCK_PRODUCTS[0]);
  
  // User Orders State
  const [userOrders, setUserOrders] = useState<UserOrder[]>(MOCK_ORDER_HISTORY);
  const [selectedOrderForTracking, setSelectedOrderForTracking] = useState<UserOrder>(MOCK_ORDER_HISTORY[0]);
  
  // Firebase Auth user state
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setCurrentUser(null);
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };
  
  // Cart State with initial items
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: products[0] || MOCK_PRODUCTS[0], // Dhakai Jamdani
      quantity: 1,
      selectedColor: 'Royal Blue Gold',
      selectedSize: 'Standard 12 Haat'
    },
    {
      product: products[2] || MOCK_PRODUCTS[2], // Sylhet Tea
      quantity: 2
    }
  ]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const handleAddReview = (productId: string, newReview: Review) => {
    setProducts(prev => prev.map(p => {
      if (p.id !== productId) return p;
      const existingReviews = p.reviews || [];
      const updatedReviews = [newReview, ...existingReviews];
      const totalScore = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
      const newRating = Number((totalScore / updatedReviews.length).toFixed(1));
      const updatedProduct = {
        ...p,
        reviews: updatedReviews,
        rating: newRating,
        reviewCount: updatedReviews.length
      };
      if (selectedProduct.id === productId) {
        setSelectedProduct(updatedProduct);
      }
      return updatedProduct;
    }));
  };

  // Product Add / Edit / Delete Handlers
  const handleSaveProduct = (productToSave: Product) => {
    setProducts(prev => {
      const index = prev.findIndex(p => p.id === productToSave.id);
      if (index > -1) {
        const updated = [...prev];
        updated[index] = productToSave;
        return updated;
      }
      return [productToSave, ...prev];
    });
    setEditingProduct(null);
    setIsAddProductModalOpen(false);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  const handleUpdateOrderStatus = (orderId: string, status: UserOrder['status']) => {
    setUserOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const handleOpenAddProduct = () => {
    if (!isAdminActive) {
      setIsAdminPasscodeModalOpen(true);
      return;
    }
    setEditingProduct(null);
    setIsAddProductModalOpen(true);
  };

  const handleOpenEditProduct = (product: Product) => {
    if (!isAdminActive) {
      setIsAdminPasscodeModalOpen(true);
      return;
    }
    setEditingProduct(product);
    setIsAddProductModalOpen(true);
  };

  // Cart operations
  const handleAddToCart = (product: Product, quantity = 1, color?: string, size?: string) => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, {
        product,
        quantity,
        selectedColor: color || product.colors?.[0],
        selectedSize: size || product.sizes?.[0]
      }];
    });
    setIsCartOpen(true);
  };

  const handleReorder = (items: CartItem[]) => {
    items.forEach(item => {
      handleAddToCart(item.product, item.quantity, item.selectedColor, item.selectedSize);
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCartItems(prev => prev.map(item => item.product.id === productId ? { ...item, quantity: qty } : item));
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handlePaymentComplete = () => {
    // Create new order entry
    if (cartItems.length > 0) {
      const sub = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
      const newOrder: UserOrder = {
        id: `SB-${Math.floor(10000 + Math.random() * 90000)}`,
        orderDate: 'Just Now',
        estimatedDelivery: 'Today by 06:00 PM',
        status: 'confirmed',
        items: [...cartItems],
        shippingAddress: {
          id: 'addr-new',
          title: 'Primary Residence',
          recipientName: currentUser?.displayName || 'Tanvir Hossain',
          phone: '+880 1712-345678',
          district: 'Dhaka',
          upazila: 'Dhanmondi',
          addressDetails: 'House 42, Road 7A, Dhanmondi, Dhaka',
          isDefault: true
        },
        shippingMethod: {
          id: 'ship-pathao',
          name: 'Pathao Express Home Delivery',
          logo: '⚡',
          deliveryTime: '24 - 48 Hours',
          cost: 60
        },
        paymentMethod: 'bkash',
        subtotal: sub,
        shippingCost: 60,
        discount: 0,
        total: sub + 60,
        rewardPointsEarned: Math.floor(sub / 100)
      };

      setUserOrders(prev => [newOrder, ...prev]);
      setSelectedOrderForTracking(newOrder);
      setCartItems([]);
    }

    setCurrentView('order-tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-rose-500 selection:text-white">
      
      {/* Global Header */}
      {currentView !== 'login' && (
        <Header
          currentView={currentView}
          onNavigate={(view) => {
            if (view === 'admin' && !isAdminActive) {
              setIsAdminPasscodeModalOpen(true);
            } else {
              setCurrentView(view);
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          cartItems={cartItems}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
          isLoggedIn={!!currentUser}
          currentUser={currentUser}
          onSignOut={handleSignOut}
          onOpenAuth={() => setCurrentView('login')}
          isAdminActive={isAdminActive}
          onOpenAdminPasscode={() => setIsAdminPasscodeModalOpen(true)}
        />
      )}

      {/* View Switcher Main Container */}
      <main className="flex-1 pb-16 lg:pb-0">
        {currentView === 'home' && (
          <HomeView
            products={products}
            onNavigate={(v) => {
              if (v === 'admin' && !isAdminActive) {
                setIsAdminPasscodeModalOpen(true);
              } else {
                setCurrentView(v);
              }
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddToCart={handleAddToCart}
            onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
            onCategorySelect={setSelectedCategory}
          />
        )}

        {currentView === 'shop' && (
          <ShopView
            products={products}
            onNavigate={(v) => {
              if (v === 'admin' && !isAdminActive) {
                setIsAdminPasscodeModalOpen(true);
              } else {
                setCurrentView(v);
              }
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddToCart={handleAddToCart}
            selectedCategory={selectedCategory}
            onCategorySelect={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            isAdminActive={isAdminActive}
            onOpenAddProduct={handleOpenAddProduct}
            onEditProduct={handleOpenEditProduct}
            onDeleteProduct={handleDeleteProduct}
          />
        )}

        {currentView === 'product-detail' && (
          <ProductDetailView
            product={selectedProduct}
            onNavigate={(v) => {
              setCurrentView(v);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onAddToCart={handleAddToCart}
            onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
            onAddReview={handleAddReview}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutView
            cartItems={cartItems}
            onNavigate={(v) => {
              setCurrentView(v);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onUpdateCartQuantity={handleUpdateCartQuantity}
            onRemoveCartItem={handleRemoveCartItem}
          />
        )}

        {currentView === 'payment' && (
          <PaymentView
            cartItems={cartItems}
            onNavigate={(v) => {
              setCurrentView(v);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onPaymentComplete={handlePaymentComplete}
          />
        )}

        {currentView === 'order-tracking' && (
          <OrderTrackingView
            onNavigate={(v) => {
              setCurrentView(v);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentView === 'orders' && (
          <OrderHistoryView
            orders={userOrders}
            onTrackOrder={(order) => {
              setSelectedOrderForTracking(order);
              setCurrentView('order-tracking');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onReorder={handleReorder}
            onNavigate={(v) => {
              setCurrentView(v);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            currentUser={currentUser}
            onOpenAuth={() => setCurrentView('login')}
          />
        )}

        {currentView === 'login' && (
          <AuthModal
            currentView={currentView}
            onNavigate={(v) => {
              setCurrentView(v);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onLoginSuccess={() => {
              setCurrentView('orders');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentView === 'admin' && (
          <AdminView
            products={products}
            orders={userOrders}
            onAddProductClick={() => {
              setEditingProduct(null);
              setIsAddProductModalOpen(true);
            }}
            onEditProductClick={(p) => {
              setEditingProduct(p);
              setIsAddProductModalOpen(true);
            }}
            onDeleteProduct={handleDeleteProduct}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onExitAdminMode={() => {
              setIsAdminActive(false);
              setCurrentView('home');
            }}
            adminPasscode={adminPasscode}
            onChangePasscode={setAdminPasscode}
          />
        )}
      </main>

      {/* Global Footer */}
      {currentView !== 'login' && (
        <Footer onNavigate={(v) => {
          if (v === 'admin' && !isAdminActive) {
            setIsAdminPasscodeModalOpen(true);
          } else {
            setCurrentView(v);
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} />
      )}

      {/* Global Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onNavigate={(v) => {
          setCurrentView(v);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* AI Assistant Concierge Modal */}
      <AiAssistantModal
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        onSelectProduct={(p) => setSelectedProduct(p)}
        onNavigate={(v) => {
          setCurrentView(v);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Admin Passcode Modal */}
      <AdminPasscodeModal
        isOpen={isAdminPasscodeModalOpen}
        onClose={() => setIsAdminPasscodeModalOpen(false)}
        onSuccess={() => {
          setIsAdminActive(true);
          setIsAdminPasscodeModalOpen(false);
          setCurrentView('admin');
        }}
        adminPasscode={adminPasscode}
      />

      {/* Add / Edit Product Modal */}
      <AddProductModal
        isOpen={isAddProductModalOpen}
        onClose={() => {
          setIsAddProductModalOpen(false);
          setEditingProduct(null);
        }}
        onSaveProduct={handleSaveProduct}
        initialProduct={editingProduct}
      />

    </div>
  );
}

