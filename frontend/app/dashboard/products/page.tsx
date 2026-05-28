'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type User = {
  id: string;
  email: string;
  role: 'ADMIN' | 'SUPPLIER' | 'CUSTOMER';
  name?: string | null;
};

type Product = {
  id: string;
  title: string;
  description: string | null;
  price: number;
  status: string;
  supplier?: {
    email: string;
    name?: string | null;
  };
};

export default function ProductsPage() {
  const router = useRouter();
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');

  async function loadProducts() {
    const res = await fetch(`${API_URL}/products`);
    const data = await res.json();
    setProducts(data);
  }

  async function createProduct() {
    if (!user) return;

    await fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        description,
        price: Number(price),
        supplierId: user.id,
      }),
    });

    setTitle('');
    setDescription('');
    setPrice('');
    loadProducts();
  }

  async function verifyProduct(id: string, status: string) {
    await fetch(`${API_URL}/products/${id}/verify`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });

    loadProducts();
  }

  function logout() {
    localStorage.removeItem('user');
    router.push('/login');
  }

  useEffect(() => {
    const savedUser = localStorage.getItem('user');

    if (!savedUser) {
      router.push('/login');
      return;
    }

    setUser(JSON.parse(savedUser));
    loadProducts();
  }, []);

  return (
    <main className="min-h-screen bg-slate-100">
      <header className="bg-slate-950 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-lg font-bold">Marketplace Dashboard</h1>
            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full bg-blue-600 px-3 py-1 text-xs">
              {user?.role}
            </span>

            <button
              onClick={logout}
              className="rounded-md border border-slate-600 px-3 py-1 text-xs hover:bg-white hover:text-black"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-6">
        <h2 className="mb-4 text-xl font-bold text-slate-950">Products</h2>

        {user?.role === 'SUPPLIER' && (
          <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <h3 className="mb-3 text-sm font-bold text-slate-900">
              Add product
            </h3>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
              <input
                className="rounded-md border px-3 py-2 text-sm"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <input
                className="rounded-md border px-3 py-2 text-sm"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <input
                className="rounded-md border px-3 py-2 text-sm"
                placeholder="Price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />

              <button
                onClick={createProduct}
                className="w-fit rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Add
              </button>
            </div>
          </div>
        )}

        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950 text-white">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Supplier</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Status</th>
                {user?.role === 'ADMIN' && (
                  <th className="px-4 py-3">Actions</th>
                )}
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b">
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-900">
                      {product.title}
                    </div>
                    <div className="text-xs text-slate-500">
                      {product.description}
                    </div>
                  </td>

                  <td className="px-4 py-3 text-slate-700">
                    {product.supplier?.name || product.supplier?.email}
                  </td>

                  <td className="px-4 py-3 text-slate-700">
                    €{product.price}
                  </td>

                  <td className="px-4 py-3">
                    <span className="rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-700">
                      {product.status}
                    </span>
                  </td>

                  {user?.role === 'ADMIN' && (
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            verifyProduct(product.id, 'OFFICIAL')
                          }
                          className="rounded-md bg-blue-600 px-2 py-1 text-xs text-white"
                        >
                          Official
                        </button>

                        <button
                          onClick={() =>
                            verifyProduct(product.id, 'UNOFFICIAL')
                          }
                          className="rounded-md bg-slate-950 px-2 py-1 text-xs text-white"
                        >
                          Unofficial
                        </button>

                        <button
                          onClick={() =>
                            verifyProduct(product.id, 'REJECTED')
                          }
                          className="rounded-md bg-red-600 px-2 py-1 text-xs text-white"
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}

              {products.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-sm text-slate-500" colSpan={5}>
                    No products yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}