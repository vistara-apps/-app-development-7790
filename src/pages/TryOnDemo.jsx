import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Upload, 
  Camera, 
  Shirt, 
  User, 
  Sparkles,
  RotateCw,
  Download,
  Share2
} from 'lucide-react';

function TryOnDemo() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const products = [
    {
      id: 1,
      name: "Classic White T-Shirt",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300",
      price: "$29.99",
      sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
      id: 2,
      name: "Denim Jacket",
      image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=300",
      price: "$79.99",
      sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
      id: 3,
      name: "Summer Dress",
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300",
      price: "$59.99",
      sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
      id: 4,
      name: "Casual Hoodie",
      image: "https://images.unsplash.com/photo-1556821840-3a9fbc86339e?w=300",
      price: "$49.99",
      sizes: ["XS", "S", "M", "L", "XL"]
    }
  ];

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTryOn = async () => {
    if (!selectedImage || !selectedProduct) return;
    
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setShowResult(true);
    }, 3000);
  };

  return (
    <div className="pt-24 pb-12 px-4 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Virtual Try-On Demo
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Experience the future of online shopping. Upload your photo and see how our products look on you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Image Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="feature-card"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <User className="w-6 h-6 mr-2" />
              Step 1: Upload Your Photo
            </h2>
            
            <div className="border-2 border-dashed border-white border-opacity-30 rounded-lg p-8 text-center">
              {selectedImage ? (
                <div className="space-y-4">
                  <img 
                    src={selectedImage} 
                    alt="Uploaded" 
                    className="w-48 h-64 object-cover mx-auto rounded-lg"
                  />
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="text-blue-200 hover:text-white transition-colors"
                  >
                    Upload Different Photo
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <Camera className="w-16 h-16 text-blue-200 mx-auto" />
                  <p className="text-blue-100">
                    Upload a clear front-facing photo for the best results
                  </p>
                  <label className="btn-primary cursor-pointer inline-flex items-center">
                    <Upload className="w-5 h-5 mr-2" />
                    Choose Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              )}
            </div>
          </motion.div>

          {/* Product Selection */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="feature-card"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Shirt className="w-6 h-6 mr-2" />
              Step 2: Choose Product
            </h2>
            
            <div className="grid grid-cols-2 gap-4">
              {products.map((product) => (
                <div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className={`cursor-pointer rounded-lg p-4 transition-all duration-300 ${
                    selectedProduct?.id === product.id
                      ? 'bg-blue-500 bg-opacity-30 border-2 border-blue-400'
                      : 'bg-white bg-opacity-10 hover:bg-opacity-20 border border-white border-opacity-20'
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover rounded-lg mb-3"
                  />
                  <h3 className="text-white font-semibold text-sm mb-1">
                    {product.name}
                  </h3>
                  <p className="text-blue-200 text-sm">{product.price}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Try On Button */}
        {selectedImage && selectedProduct && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <button
              onClick={handleTryOn}
              disabled={isProcessing}
              className="btn-primary text-2xl px-12 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <>
                  <RotateCw className="w-6 h-6 mr-2 animate-spin inline" />
                  Processing...
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6 mr-2 inline" />
                  Try On Now
                </>
              )}
            </button>
          </motion.div>
        )}

        {/* Results */}
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="feature-card text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-8">
              Your Virtual Try-On Result
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
              <div>
                <h3 className="text-xl text-white mb-4">Original Photo</h3>
                <img 
                  src={selectedImage} 
                  alt="Original" 
                  className="w-64 h-80 object-cover mx-auto rounded-lg"
                />
              </div>
              
              <div>
                <h3 className="text-xl text-white mb-4">With {selectedProduct.name}</h3>
                <div className="w-64 h-80 bg-gradient-to-br from-purple-500 to-blue-600 mx-auto rounded-lg flex items-center justify-center relative overflow-hidden">
                  <img 
                    src={selectedImage} 
                    alt="Try-on result" 
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-600 opacity-30"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-16 h-16 text-white opacity-80" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-500 bg-opacity-20 border border-green-400 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-bold text-green-300 mb-3">
                Perfect Fit Recommendation
              </h3>
              <p className="text-green-200 mb-4">
                Based on your body measurements, we recommend size <strong>Medium</strong> for the best fit.
                This size will provide optimal comfort and appearance.
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {selectedProduct.sizes.map((size) => (
                  <span
                    key={size}
                    className={`px-3 py-1 rounded-full text-sm ${
                      size === 'M' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-white bg-opacity-20 text-white'
                    }`}
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                <Download className="w-5 h-5 mr-2" />
                Download Result
              </button>
              <button className="btn-secondary">
                <Share2 className="w-5 h-5 mr-2" />
                Share
              </button>
              <button
                onClick={() => {
                  setShowResult(false);
                  setSelectedImage(null);
                  setSelectedProduct(null);
                }}
                className="btn-secondary"
              >
                Try Another
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default TryOnDemo;