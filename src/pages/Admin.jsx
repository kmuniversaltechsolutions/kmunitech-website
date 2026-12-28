import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LockKeyhole, LogOut, Plus, Save, ShieldCheck, Trash2, Upload } from 'lucide-react';
import { PRODUCTS, SITE, TEAM, TESTIMONIALS } from '../data/siteConfig';

const ADMIN_USERNAME = 'admin@kmunitech';
const ADMIN_PASSWORD = 'Admin@100625';
const AUTH_KEY = 'km_unitech_admin_authenticated';
const CONTENT_KEY = 'km_unitech_admin_content';

const defaultContent = {
  site: {
    name: SITE.name,
    legalName: SITE.legalName,
    tagline: SITE.tagline,
    summary: SITE.summary,
    email: SITE.email,
    phone: SITE.phone || '',
    location: SITE.location,
    founded: SITE.founded,
  },
  products: PRODUCTS,
  team: TEAM,
  testimonials: TESTIMONIALS,
  photos: {
    logo: '/km-unitech-logo.jpg',
  },
};

function loadContent() {
  try {
    const stored = localStorage.getItem(CONTENT_KEY);
    if (!stored) return defaultContent;
    const parsed = JSON.parse(stored);
    return {
      ...defaultContent,
      ...parsed,
      site: { ...defaultContent.site, ...parsed.site },
      photos: { ...defaultContent.photos, ...parsed.photos },
    };
  } catch {
    return defaultContent;
  }
}

export default function Admin() {
  const navigate = useNavigate();
  const [authenticated, setAuthenticated] = useState(() => sessionStorage.getItem(AUTH_KEY) === 'true');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('site');
  const [content, setContent] = useState(loadContent);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    document.title = 'Admin Panel — KM UniTech';
  }, []);

  const handleLogin = (event) => {
    event.preventDefault();
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      sessionStorage.setItem(AUTH_KEY, 'true');
      setAuthenticated(true);
      setLoginError('');
      setPassword('');
    } else {
      setLoginError('Invalid username or password.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_KEY);
    setAuthenticated(false);
    navigate('/');
  };

  const updateSection = (section, value) => {
    setContent((current) => ({ ...current, [section]: value }));
  };

  const updateArrayItem = (section, index, field, value) => {
    setContent((current) => ({
      ...current,
      [section]: current[section].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeArrayItem = (section, index) => {
    setContent((current) => ({
      ...current,
      [section]: current[section].filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const addArrayItem = (section) => {
    const templates = {
      products: { id: `product-${Date.now()}`, name: 'New Product', category: 'Digital Platform', status: 'IN DEVELOPMENT', statusTone: 'dev', version: 'preview', tagline: '', description: '', capabilities: [], ctaLabel: 'Learn More', ctaHref: '/contact', external: false, specs: [] },
      team: { name: 'New Team Member', role: 'Role', focus: '', initials: 'NT', email: '', linkedin: null },
      testimonials: { quote: '', author: '', role: '', initials: '' },
    };
    setContent((current) => ({ ...current, [section]: [...current[section], templates[section]] }));
  };

  const saveContent = () => {
    localStorage.setItem(CONTENT_KEY, JSON.stringify(content));
    window.dispatchEvent(new CustomEvent('km-content-updated', { detail: content }));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  };

  if (!authenticated) {
    return (
      <section className="min-h-[calc(100vh-68px)] bg-[#F4F7F5] px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-md rounded-xl border border-[#DEE7E1] bg-white p-6 shadow-[0_24px_60px_-36px_rgba(17,32,25,0.35)] sm:p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EAF4EE] text-[#176B4D]">
            <LockKeyhole className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#176B4D]">Secure access</p>
          <h1 className="mt-2 text-[28px] font-extrabold tracking-[-0.035em] text-[#112019]">Admin Panel</h1>
          <p className="mt-2 text-[14px] leading-6 text-[#405047]">Sign in with an authorized KM UniTech account.</p>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label htmlFor="admin-username" className="mb-1.5 block text-[13px] font-semibold text-[#112019]">Username</label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="w-full rounded-lg border border-[#C9D5CE] bg-white px-3.5 py-3 text-[14px] text-[#112019] outline-none transition focus:border-[#176B4D]"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-1.5 block text-[13px] font-semibold text-[#112019]">Password</label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-lg border border-[#C9D5CE] bg-white px-3.5 py-3 text-[14px] text-[#112019] outline-none transition focus:border-[#176B4D]"
              />
            </div>
            {loginError && <p role="alert" className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2.5 text-[13px] text-[#991B1B]">{loginError}</p>}
            <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#112019] px-4 py-3 text-[14px] font-semibold text-white transition hover:bg-[#176B4D]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Sign in
            </button>
          </form>
        </div>
      </section>
    );
  }

  const tabs = [
    ['site', 'Site Details'],
    ['products', 'Products'],
    ['team', 'Team'],
    ['testimonials', 'Testimonials'],
    ['photos', 'Photos'],
  ];

  return (
    <section className="min-h-[calc(100vh-68px)] bg-[#F4F7F5] py-10 lg:py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 border-b border-[#DEE7E1] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#176B4D]">Authorized workspace</p>
            <h1 className="mt-2 text-[32px] font-extrabold tracking-[-0.035em] text-[#112019]">Content Control</h1>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={saveContent} className="inline-flex items-center gap-2 rounded-lg bg-[#176B4D] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#11583F]">
              <Save className="h-4 w-4" aria-hidden="true" />
              {saved ? 'Saved' : 'Save Changes'}
            </button>
            <button type="button" onClick={handleLogout} className="inline-flex items-center gap-2 rounded-lg border border-[#C9D5CE] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#112019] hover:bg-[#F4F7F5]">
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Logout
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[210px_minmax(0,1fr)]">
          <nav className="flex gap-1 overflow-x-auto lg:flex-col" aria-label="Admin sections">
            {tabs.map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`shrink-0 rounded-lg px-3.5 py-2.5 text-left text-[13.5px] font-semibold lg:w-full ${activeTab === id ? 'bg-[#EAF4EE] text-[#176B4D]' : 'text-[#405047] hover:bg-white'}`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="rounded-xl border border-[#DEE7E1] bg-white p-5 sm:p-7">
            {activeTab === 'site' && (
              <div className="grid gap-5 sm:grid-cols-2">
                {Object.entries(content.site).map(([key, value]) => (
                  <label key={key} className="block sm:[&:last-child]:col-span-2">
                    <span className="mb-1.5 block text-[12.5px] font-semibold capitalize text-[#405047]">{key.replace(/([A-Z])/g, ' $1')}</span>
                    {key === 'summary' ? (
                      <textarea value={value} onChange={(event) => updateSection('site', { ...content.site, [key]: event.target.value })} rows={4} className="w-full resize-y rounded-lg border border-[#C9D5CE] px-3.5 py-2.5 text-[14px] text-[#112019] outline-none focus:border-[#176B4D]" />
                    ) : (
                      <input value={value} onChange={(event) => updateSection('site', { ...content.site, [key]: event.target.value })} className="w-full rounded-lg border border-[#C9D5CE] px-3.5 py-2.5 text-[14px] text-[#112019] outline-none focus:border-[#176B4D]" />
                    )}
                  </label>
                ))}
              </div>
            )}

            {activeTab === 'products' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[13px] leading-5 text-[#66756D]">Manage product names, descriptions, status, links, and specifications.</p>
                  <button type="button" onClick={() => addArrayItem('products')} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#C9D5CE] px-3 py-2 text-[12.5px] font-semibold text-[#112019] hover:bg-[#F4F7F5]"><Plus className="h-4 w-4" /> Add Product</button>
                </div>
                {content.products.map((product, index) => (
                  <article key={product.id || index} className="rounded-xl border border-[#DEE7E1] p-4 sm:p-5">
                    <div className="mb-4 flex items-center justify-between border-b border-[#EDF2EF] pb-3">
                      <span className="font-mono text-[11px] font-semibold text-[#176B4D]">PRODUCT {String(index + 1).padStart(2, '0')}</span>
                      <button type="button" onClick={() => removeArrayItem('products', index)} aria-label={`Remove ${product.name}`} className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E7CACA] text-[#9B2C2C] hover:bg-[#FEF2F2]"><Trash2 className="h-4 w-4" /></button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {[['name', 'Product name'], ['category', 'Category'], ['status', 'Status'], ['statusTone', 'Status tone'], ['version', 'Version'], ['tagline', 'Tagline'], ['ctaLabel', 'Button label'], ['ctaHref', 'Button link']].map(([field, label]) => (
                        <label key={field}>
                          <span className="mb-1.5 block text-[12.5px] font-semibold text-[#405047]">{label}</span>
                          <input value={product[field] || ''} onChange={(event) => updateArrayItem('products', index, field, event.target.value)} className="w-full rounded-lg border border-[#C9D5CE] px-3 py-2.5 text-[13.5px] text-[#112019] outline-none focus:border-[#176B4D]" />
                        </label>
                      ))}
                      <label className="sm:col-span-2">
                        <span className="mb-1.5 block text-[12.5px] font-semibold text-[#405047]">Description</span>
                        <textarea value={product.description || ''} onChange={(event) => updateArrayItem('products', index, 'description', event.target.value)} rows={3} className="w-full resize-y rounded-lg border border-[#C9D5CE] px-3 py-2.5 text-[13.5px] text-[#112019] outline-none focus:border-[#176B4D]" />
                      </label>
                      <label>
                        <span className="mb-1.5 block text-[12.5px] font-semibold text-[#405047]">Capabilities (one per line)</span>
                        <textarea value={(product.capabilities || []).join('\n')} onChange={(event) => updateArrayItem('products', index, 'capabilities', event.target.value.split('\n').filter(Boolean))} rows={5} className="w-full resize-y rounded-lg border border-[#C9D5CE] px-3 py-2.5 text-[13.5px] text-[#112019] outline-none focus:border-[#176B4D]" />
                      </label>
                      <label>
                        <span className="mb-1.5 block text-[12.5px] font-semibold text-[#405047]">External link</span>
                        <select value={product.external ? 'true' : 'false'} onChange={(event) => updateArrayItem('products', index, 'external', event.target.value === 'true')} className="w-full rounded-lg border border-[#C9D5CE] px-3 py-2.5 text-[13.5px] text-[#112019] outline-none focus:border-[#176B4D]">
                          <option value="false">Internal website link</option>
                          <option value="true">Open in a new tab</option>
                        </select>
                      </label>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {activeTab === 'team' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[13px] text-[#66756D]">Add or update people shown on the About page.</p>
                  <button type="button" onClick={() => addArrayItem('team')} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#C9D5CE] px-3 py-2 text-[12.5px] font-semibold text-[#112019] hover:bg-[#F4F7F5]"><Plus className="h-4 w-4" /> Add Member</button>
                </div>
                {content.team.map((member, index) => (
                  <article key={index} className="grid gap-4 rounded-xl border border-[#DEE7E1] p-4 sm:grid-cols-2 sm:p-5">
                    {[['name', 'Name'], ['role', 'Role'], ['focus', 'Focus'], ['initials', 'Initials'], ['email', 'Email'], ['linkedin', 'LinkedIn URL']].map(([field, label]) => (
                      <label key={field}>
                        <span className="mb-1.5 block text-[12.5px] font-semibold text-[#405047]">{label}</span>
                        <input value={member[field] || ''} onChange={(event) => updateArrayItem('team', index, field, event.target.value || null)} className="w-full rounded-lg border border-[#C9D5CE] px-3 py-2.5 text-[13.5px] outline-none focus:border-[#176B4D]" />
                      </label>
                    ))}
                    <button type="button" onClick={() => removeArrayItem('team', index)} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#E7CACA] px-3 text-[12.5px] font-semibold text-[#9B2C2C] hover:bg-[#FEF2F2] sm:col-span-2"><Trash2 className="h-4 w-4" /> Remove Member</button>
                  </article>
                ))}
              </div>
            )}

            {activeTab === 'testimonials' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[13px] text-[#66756D]">Manage partner feedback shown on the homepage.</p>
                  <button type="button" onClick={() => addArrayItem('testimonials')} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#C9D5CE] px-3 py-2 text-[12.5px] font-semibold text-[#112019] hover:bg-[#F4F7F5]"><Plus className="h-4 w-4" /> Add Feedback</button>
                </div>
                {content.testimonials.map((item, index) => (
                  <article key={index} className="grid gap-4 rounded-xl border border-[#DEE7E1] p-4 sm:grid-cols-2 sm:p-5">
                    <label className="sm:col-span-2">
                      <span className="mb-1.5 block text-[12.5px] font-semibold text-[#405047]">Quote</span>
                      <textarea value={item.quote || ''} onChange={(event) => updateArrayItem('testimonials', index, 'quote', event.target.value)} rows={4} className="w-full resize-y rounded-lg border border-[#C9D5CE] px-3 py-2.5 text-[13.5px] outline-none focus:border-[#176B4D]" />
                    </label>
                    {[['author', 'Author'], ['role', 'Role'], ['initials', 'Initials']].map(([field, label]) => (
                      <label key={field}>
                        <span className="mb-1.5 block text-[12.5px] font-semibold text-[#405047]">{label}</span>
                        <input value={item[field] || ''} onChange={(event) => updateArrayItem('testimonials', index, field, event.target.value)} className="w-full rounded-lg border border-[#C9D5CE] px-3 py-2.5 text-[13.5px] outline-none focus:border-[#176B4D]" />
                      </label>
                    ))}
                    <button type="button" onClick={() => removeArrayItem('testimonials', index)} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#E7CACA] px-3 text-[12.5px] font-semibold text-[#9B2C2C] hover:bg-[#FEF2F2] sm:col-span-2"><Trash2 className="h-4 w-4" /> Remove Feedback</button>
                  </article>
                ))}
              </div>
            )}

            {activeTab === 'photos' && (
              <div className="grid gap-6 sm:grid-cols-2">
                {Object.entries(content.photos).map(([key, value]) => (
                  <div key={key}>
                    <label className="block">
                      <span className="mb-1.5 block text-[12.5px] font-semibold capitalize text-[#405047]">{key} image URL</span>
                      <input
                        value={value.startsWith('data:') ? 'Uploaded image' : value}
                        onChange={(event) => updateSection('photos', { ...content.photos, [key]: event.target.value })}
                        className="w-full rounded-lg border border-[#C9D5CE] px-3.5 py-2.5 text-[14px] text-[#112019] outline-none focus:border-[#176B4D]"
                      />
                    </label>
                    <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#AABAB0] px-4 py-3 text-[13px] font-semibold text-[#405047] hover:bg-[#F4F7F5]">
                      <Upload className="h-4 w-4" /> Upload Image
                      <input type="file" accept="image/*" className="hidden" onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => updateSection('photos', { ...content.photos, [key]: String(reader.result) });
                        reader.readAsDataURL(file);
                      }} />
                    </label>
                    {value && <img src={value} alt={`${key} preview`} className="mt-3 h-32 w-full rounded-lg border border-[#DEE7E1] object-contain bg-[#F4F7F5]" />}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
