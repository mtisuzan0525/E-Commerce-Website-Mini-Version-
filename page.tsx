import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function AdminPage() {
  const session = await auth();
  if (!session?.user) return <div>Login required.</div>;
  // Very simple guard: only seed admin email (customize)
  if (session.user.email !== (process.env.SEED_ADMIN_EMAIL || 'admin@example.com')) return <div>Not authorized.</div>;

  const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } });
  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4">Admin</h1>
      <form action="/api/products" method="POST" className="card p-4 grid md:grid-cols-2 gap-3 mb-6">
        <input name="sku" placeholder="SKU" className="border rounded-xl px-3 py-2" required/>
        <input name="name" placeholder="Name" className="border rounded-xl px-3 py-2" required/>
        <input name="price" placeholder="Price" className="border rounded-xl px-3 py-2" required/>
        <input name="stock" placeholder="Stock" className="border rounded-xl px-3 py-2" required/>
        <input name="imageUrl" placeholder="Image URL (/demo/black-tee.jpg)" className="border rounded-xl px-3 py-2" />
        <textarea name="description" placeholder="Description" className="border rounded-xl px-3 py-2 md:col-span-2" />
        <button className="btn btn-primary md:col-span-2">Add / Update Product</button>
      </form>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
        {products.map(p => (
          <div className="card p-4" key={p.id}>
            <div className="text-sm text-gray-500">{p.sku}</div>
            <div className="font-medium">{p.name}</div>
            <div>${'{'}Number(p.price).toFixed(2){'}'}</div>
            <div className="text-sm text-gray-500">Stock: {p.stock}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
