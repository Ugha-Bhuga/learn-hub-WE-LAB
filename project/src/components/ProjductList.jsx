
import { useState, useEffect } from 'react';

export function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const fetchProducts = async () => {
            try {
                const response = await fetch('/data_json/products.json');

                if (!response.ok) {
                    throw new Error(`HTTP Error: ${response.status}`);
                }

                const data = await response.json();

                if (isMounted) {
                    setProducts(data.products);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchProducts();

        return () => {
            isMounted = false;
        };
    }, []);

    // Loading State
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-950">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-700 border-t-blue-500"></div>
            </div>
        );
    }

    // Error State
    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-950">
                <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-red-400">
                    Error: {error}
                </p>
            </div>
        );
    }

    return (
        <section className="relative min-h-screen overflow-hidden bg-gray-950 px-6 py-20 text-white md:px-20">

            {/* Background Effects */}
            <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl"></div>
            <div className="absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-purple-600/20 blur-3xl"></div>

            {/* Section Heading */}
            <div className="relative z-10 mx-auto mb-14 max-w-7xl text-center">

                <p className="mb-4 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold tracking-widest text-blue-400">
                    OUR INVENTORY
                </p>

                <h2 className="mb-4 text-4xl font-extrabold md:text-5xl">
                    Product <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Collection</span>
                </h2>

                <p className="mx-auto max-w-xl leading-7 text-gray-400">
                    Explore our complete product collection, check prices,
                    discover categories, and browse available sub-items.
                </p>

                <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"></div>

                {/* Product Count */}
                <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-900/80 px-5 py-2">
                    <span className="h-2 w-2 rounded-full bg-green-400"></span>
                    <span className="text-sm text-gray-400">
                        Total Products:
                    </span>
                    <span className="font-bold text-blue-400">
                        {products.length}
                    </span>
                </div>
            </div>

            {/* Product Grid */}
            <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

                {products.map((product) => (
                    <div
                        key={product.id}
                        className="group overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/80 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10"
                    >

                        {/* Product Top Section */}
                        <div className="relative overflow-hidden border-b border-gray-800 bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-6">

                            {/* Product ID */}
                            <span className="absolute right-5 top-5 rounded-full bg-gray-950/80 px-3 py-1 text-xs font-semibold text-blue-400 backdrop-blur-md">
                                #{product.id}
                            </span>

                            {/* Product Icon */}
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-2xl text-blue-400 transition-transform duration-300 group-hover:scale-110">
                                📦
                            </div>

                            {/* Category */}
                            <span className="mb-3 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold capitalize text-blue-400">
                                {product.category}
                            </span>

                            {/* Product Name */}
                            <h3 className="mt-2 text-xl font-bold text-white transition-colors group-hover:text-blue-400">
                                {product.name}
                            </h3>
                        </div>

                        {/* Product Details */}
                        <div className="space-y-5 p-6">

                            {/* Price */}
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-400">
                                    Price
                                </span>

                                <span className="text-xl font-bold text-blue-400">
                                    ${product.price}
                                </span>
                            </div>

                            {/* Stock */}
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-400">
                                    Stock
                                </span>

                                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                    product.stock > 0
                                        ? 'bg-green-500/10 text-green-400'
                                        : 'bg-red-500/10 text-red-400'
                                }`}>
                                    {product.stock > 0
                                        ? `${product.stock} Available`
                                        : 'Out of Stock'}
                                </span>
                            </div>

                            {/* Sub Items Section */}
                            <div className="border-t border-gray-800 pt-5">

                                <h4 className="mb-4 flex items-center gap-2 font-semibold text-gray-200">
                                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-500"></span>
                                    Sub Items

                                    <span className="ml-auto rounded-full bg-blue-500/10 px-2 py-1 text-xs text-blue-400">
                                        {product.sub_items?.length || 0}
                                    </span>
                                </h4>

                                {product.sub_items?.length > 0 ? (
                                    <div className="space-y-3">

                                        {product.sub_items.map((item) => (
                                            <div
                                                key={item.id}
                                                className="rounded-xl border border-gray-800 bg-gray-950/70 p-4 transition-all duration-300 hover:border-blue-500/40 hover:bg-gray-900"
                                            >

                                                <div className="flex items-center justify-between gap-3">
                                                    <p className="font-medium text-gray-200">
                                                        {item.name}
                                                    </p>

                                                    <span className="shrink-0 font-semibold text-blue-400">
                                                        ${item.price}
                                                    </span>
                                                </div>

                                                <div className="mt-3 flex items-center justify-between">
                                                    <span className="text-xs text-gray-500">
                                                        Available Stock
                                                    </span>

                                                    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${
                                                        item.stock > 0
                                                            ? 'bg-green-500/10 text-green-400'
                                                            : 'bg-red-500/10 text-red-400'
                                                    }`}>
                                                        {item.stock > 0
                                                            ? `${item.stock} Available`
                                                            : 'Out of Stock'}
                                                    </span>
                                                </div>

                                            </div>
                                        ))}

                                    </div>
                                ) : (
                                    <p className="rounded-xl border border-gray-800 bg-gray-950/70 px-4 py-5 text-center text-sm text-gray-500">
                                        No sub items available
                                    </p>
                                )}

                            </div>
                        </div>
                    </div>
                ))}

            </div>

            {/* Empty State */}
            {products.length === 0 && (
                <div className="relative z-10 mx-auto max-w-lg rounded-2xl border border-gray-800 bg-gray-900/80 p-10 text-center">
                    <div className="mb-4 text-4xl">📦</div>
                    <h3 className="mb-2 text-xl font-bold text-white">
                        No Products Found
                    </h3>
                    <p className="text-sm text-gray-400">
                        There are currently no products available.
                    </p>
                </div>
            )}

        </section>
    );
}
