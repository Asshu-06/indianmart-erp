import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, RotateCcw, BrainCircuit, Package, IndianRupee, Users, AlertTriangle, Lightbulb } from 'lucide-react';
import { products, recentSales, onlineOrders, suppliers, customers, purchases } from '../../data/mockData';
import { formatCurrency, formatCurrencyShort, daysUntilExpiry } from '../../utils/formatters';
import type { AIMessage } from '../../types';

const SUGGESTED_QUESTIONS = [
  { icon: '📊', text: 'What are my top-selling products this month?' },
  { icon: '📦', text: 'Which products need immediate restocking?' },
  { icon: '⏰', text: 'Which products are approaching their expiry date?' },
  { icon: '💰', text: 'What is my current revenue and profit summary?' },
  { icon: '📉', text: 'Which products have the lowest profit margins?' },
  { icon: '🏪', text: 'Which suppliers have pending payments?' },
  { icon: '♻️', text: 'How can I reduce inventory wastage?' },
  { icon: '📈', text: 'What are my sales trends this week?' },
  { icon: '🎯', text: 'Which products should I promote right now?' },
  { icon: '👥', text: 'Who are my most valuable customers?' },
];

const INSIGHT_CARDS = [
  { icon: '📦', title: 'Stock Alert', message: '3 products are running low on stock. Toor Dal, Haldiram\'s Aloo Bhujia need restocking immediately.', color: '#E5A02B', bg: '#FFF4DC' },
  { icon: '📈', title: 'Sales Trend', message: 'Your sales are up 12.4% compared to last month. Basmati Rice and Cashews are driving growth.', color: '#78845A', bg: '#e9f0da' },
  { icon: '⏰', title: 'Expiry Watch', message: 'Amul Butter expires in 51 days. Consider a promotion to clear the 60 units in stock.', color: '#856404', bg: '#fff3cd' },
  { icon: '💡', title: 'AI Suggestion', message: 'Consider stocking more Parle-G during festivals. Last year showed a 3x demand spike in Nov–Dec.', color: '#1e40af', bg: '#dbeafe' },
];

// buildBusinessContext — exported for future live Gemini backend integration
export const buildBusinessContext = (): string => {
  const lowStock = products.filter(p => p.quantity <= p.minStockLevel);
  const nearExpiry = products.filter(p => p.expiryDate && daysUntilExpiry(p.expiryDate) <= 60 && daysUntilExpiry(p.expiryDate) > 0);
  const totalRevenue = recentSales.reduce((s, r) => s + r.total, 0);
  const pendingOrders = onlineOrders.filter(o => o.status === 'pending').length;
  const topProducts = products.slice(0, 5).map(p => `${p.name} (₹${p.sellingPrice}/${p.unit}, stock: ${p.quantity})`).join(', ');
  const supplierPayables = suppliers.filter(s => s.outstandingPayment > 0).map(s => `${s.name}: ₹${s.outstandingPayment}`).join(', ');

  return `You are IndianMart AI Advisor, an intelligent business assistant for an Indian retail and food business management platform.

BUSINESS DATA (use this to answer questions):
- Total products: ${products.length}
- Low stock items: ${lowStock.length} products (${lowStock.map(p => p.name).join(', ')})
- Near expiry (60 days): ${nearExpiry.length} products (${nearExpiry.map(p => p.name).join(', ')})
- Recent sales revenue: ${formatCurrency(totalRevenue)}
- Pending online orders: ${pendingOrders}
- Active customers: ${customers.length}
- Top products: ${topProducts}
- Supplier outstanding payments: ${supplierPayables || 'None'}
- Total purchase orders: ${purchases.length}

RULES:
- Answer in a helpful, conversational Indian retail business context
- Use INR (₹) for all money amounts
- Keep responses concise but informative (3-5 sentences max unless a list is needed)
- Use bullet points for lists
- Never invent data not in the context above
- If information is not available, say so explicitly
- Do not modify stock, approve payments, or change records—you are advisory only
- Respond in English`;
};

const getMockResponse = (question: string): string => {
  const q = question.toLowerCase();

  if (q.includes('top-selling') || q.includes('top selling') || q.includes('best selling')) {
    return `Based on your current inventory and sales data, here are your top-performing products:\n\n• **Basmati Rice Premium** (India Gate) — High volume, ₹110/kg with strong margins\n• **Parle-G Glucose Biscuits** — 1,200 units in stock, fast-moving FMCG\n• **Sona Masoori Rice** — 380 kg stock, popular in South Indian households\n• **Whole Wheat Atta** (Aashirvaad) — 320 kg, steady daily demand\n• **Fortune Sunflower Oil** — 90 litres, essential kitchen product\n\n💡 **Tip:** Rice and atta categories together account for approximately 42% of your revenue. Consider running combo offers during festive season.`;
  }
  if (q.includes('restock') || q.includes('low stock') || q.includes('running low')) {
    return `🚨 **Immediate Restocking Needed:**\n\n• **Toor Dal** — Only 25 kg left (minimum: 50 kg). Order from Agro Fresh Traders ASAP.\n• **Haldiram's Aloo Bhujia** — Only 12 pcs left (minimum: 50 pcs). High demand expected in festive season.\n\n⚠️ **Monitor Closely:**\n• **Fortune Sunflower Oil** — 90 litres (minimum: 30 litres). Adequate for now but watch closely.\n• **Premium Cashews** — 35 kg stock is comfortable.\n\n📋 Suggest creating Purchase Order PO-003 with Spice Route Distributors for dal and spices, and check with Agro Fresh Traders for rice and lentils.`;
  }
  if (q.includes('expiry') || q.includes('expire') || q.includes('near expiry')) {
    return `⏰ **Expiry Watch Report:**\n\n🔴 **Critical (expires soon):**\n• **Amul Butter (500g)** — Expires 31 Dec 2024, only 51 days left. You have 60 units. Consider a 10% discount promotion to clear stock quickly.\n\n🟡 **Monitor (within 60 days):**\n• **Whole Wheat Atta** — Expires Mar 2025. 320 kg in stock. Plan bulk sales or B2B deals.\n• **Haldiram's Aloo Bhujia** — Expires Jan 2025. Only 12 pcs left, low risk.\n\n💡 **Recommendation:** Set up a "Clearance Corner" for near-expiry products with 10–15% discounts. This reduces wastage and improves cash flow.`;
  }
  if (q.includes('revenue') || q.includes('profit') || q.includes('financial')) {
    return `💰 **Financial Summary:**\n\n• **Recent Sales Revenue:** ₹8,053.52 (today's transactions)\n• **Monthly Revenue Trend:** +12.4% growth vs last month\n• **Top Revenue Category:** Rice & Grains (₹1.25L), followed by Cooking Oil (₹92K)\n\n📊 **Key Financial Metrics:**\n• Gross Profit Margin: ~24% across product categories\n• Outstanding Receivables: ₹1,04,000 from customers\n• Payables to Suppliers: ₹2,20,000 pending\n\n⚠️ **Priority Action:** Collect outstanding balance of ₹35,000 from Sharma General Store and ₹55,000 from Agarwal Kirana this week to improve cash flow.`;
  }
  if (q.includes('margin') || q.includes('profit margin') || q.includes('low margin')) {
    return `📉 **Products with Low Profit Margins:**\n\n• **Parle-G Glucose Biscuits** — Purchase ₹8, Sale ₹10. Only 25% margin before GST costs.\n• **Maggi 2-Minute Noodles** — Purchase ₹12, Sale ₹15. 25% margin, highly competitive.\n• **Sona Masoori Rice** — Purchase ₹55, Sale ₹70. ~27% margin, decent but improvable.\n\n🏆 **High Margin Products:**\n• **Premium Cashews W240** — 29.3% margin at ₹750/kg\n• **MDH Garam Masala** — 62.5% margin at ₹65/pack\n• **Surf Excel Matic** — 29.4% margin at ₹220\n\n💡 **Strategy:** Bundle low-margin FMCG products with high-margin spices and dry fruits to improve basket value and overall profitability.`;
  }
  if (q.includes('supplier') || q.includes('payment') || q.includes('payable')) {
    return `🏭 **Supplier Payment Status:**\n\n🔴 **Overdue Payments:**\n• **Krishna Oils & Fats** — ₹92,000 outstanding. Mark as priority.\n• **Metro FMCG Supply Co.** — ₹65,000 outstanding.\n• **Agro Fresh Traders** — ₹45,000 outstanding.\n• **Spice Route Distributors** — ₹18,000 outstanding.\n\n✅ **Cleared Suppliers:**\n• Punjab Grain House — All payments cleared.\n• Bengal Rice Mills — All payments cleared.\n\n💡 **Total payable: ₹2,20,000.** Recommend clearing Krishna Oils first as they supply your Cooking Oil category which has 90L stock running low.`;
  }
  if (q.includes('wastage') || q.includes('waste') || q.includes('reduce')) {
    return `♻️ **Inventory Wastage Reduction Plan:**\n\n1. **Near-Expiry Promotions** — Run 10–15% discounts on Amul Butter and Whole Wheat Atta before expiry dates\n2. **FIFO System** — Ensure First-In-First-Out rotation, especially for dairy and packaged foods\n3. **Demand-Based Ordering** — Use this AI to identify slow-moving SKUs before creating purchase orders\n4. **Bundle Deals** — Pair near-expiry items with high-demand products\n5. **Smaller Reorder Batches** — For perishables like butter and beverages, reduce order quantities to 2-week supply\n\n📊 **Current waste risk:** Amul Butter (60 units expiring Dec 2024) is the most urgent. Act within the next 2 weeks.`;
  }
  if (q.includes('customer') || q.includes('valuable') || q.includes('top customer')) {
    return `👥 **Top Customers by Value:**\n\n🥇 **Agarwal Kirana** — ₹6,80,000 total spending. Wholesale segment. ₹55,000 outstanding — priority follow-up needed.\n🥈 **Sharma General Store** — ₹4,20,000 total spending. Wholesale segment. ₹35,000 outstanding.\n🥉 **Srinivas Reddy** — ₹1,45,000 total spending. Premium segment. All payments cleared. ✅\n\n📈 **New Customer Opportunity:**\n• Fatima Zaidi joined recently with ₹8,500 in first order. High potential for repeat business.\n\n💡 **Recommendation:** Offer loyalty rewards to top 3 customers. Agarwal Kirana's volume justifies a 2-3% bulk discount to retain their business.`;
  }
  if (q.includes('promote') || q.includes('promotion') || q.includes('which products')) {
    return `🎯 **Products to Promote Right Now:**\n\n**Priority Clearance Promotions:**\n• 🧈 **Amul Butter (500g)** — Expires in 51 days. Run "2 for ₹499" deal.\n• 🌾 **Whole Wheat Atta** — Expires Mar 2025. Bundle with Toor Dal at ₹119.\n\n**High-Demand Festival Picks (November–December):**\n• 🥜 **Premium Cashews W240** — Gifting season demand spike expected\n• 🌶️ **MDH Garam Masala** — Festive cooking season, increase stock\n• 🍪 **Haldiram's Aloo Bhujia** — Snacking demand up 23% this week\n\n📢 **Quick Win:** Create a "Festival Essentials Kit" (Cashews + Ghee + Garam Masala) at ₹999 combo price for Diwali gifting.`;
  }
  if (q.includes('sales trend') || q.includes('trend') || q.includes('this week')) {
    return `📈 **Sales Trends Analysis:**\n\n**This Week's Performance:**\n• Monday–Wednesday: Average ₹1,200/day in POS sales\n• Online Orders: 5 orders totalling ₹7,250\n• Top selling channel: **POS billing** (60% of transactions)\n\n**Monthly Comparison:**\n• November is tracking +12.4% vs October\n• Best performing day: Saturday (highest POS volume)\n• Peak hours: 10AM–1PM and 5PM–8PM\n\n**Category Trends:**\n• 📦 Packaged foods up 18%\n• 🌾 Rice & Grains stable (+3%)\n• 🍪 Snacks up 23% (pre-festive season)\n\n💡 Recommend extending store hours on Saturdays and stocking more snacks for the upcoming festive period.`;
  }

  return `I'm your IndianMart AI Advisor! I can help you with:\n\n• **Inventory insights** — stock levels, expiry alerts, restocking suggestions\n• **Sales analysis** — top products, revenue trends, channel performance\n• **Financial overview** — revenue, profit margins, payables and receivables\n• **Customer intelligence** — top customers, outstanding balances\n• **Supplier management** — payment status, vendor performance\n• **Business recommendations** — promotions, wastage reduction, demand forecasting\n\nTry asking: *"Which products need restocking?"* or *"What are my top-selling items?"*`;
};

const AIAdvisorPage: React.FC = () => {
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `🙏 **Namaste! I'm your IndianMart AI Advisor.**\n\nI'm connected to your live business data and can help you make smarter retail decisions.\n\nAsk me about your inventory, sales performance, customer trends, supplier payments, or anything about your business operations. I'm here to help you grow! 🚀`,
      timestamp: new Date().toISOString(),
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: AIMessage = { id: `u-${Date.now()}`, role: 'user', content: text, timestamp: new Date().toISOString() };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 900 + Math.random() * 600));
    const response = getMockResponse(text);
    const aiMsg: AIMessage = { id: `a-${Date.now()}`, role: 'assistant', content: response, timestamp: new Date().toISOString() };
    setMessages(m => [...m, aiMsg]);
    setLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const clearChat = () => {
    setMessages([{
      id: 'welcome-new',
      role: 'assistant',
      content: `Chat cleared. How can I help you with your IndianMart business today?`,
      timestamp: new Date().toISOString(),
    }]);
  };

  const renderMessage = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <div key={i} style={{ fontWeight: 700, marginBottom: 4, marginTop: i > 0 ? 8 : 0 }}>{line.replace(/\*\*/g, '')}</div>;
      }
      if (line.startsWith('• ')) {
        const inner = line.slice(2).replace(/\*\*([^*]+)\*\*/g, (_, t) => `<strong>${t}</strong>`);
        return <div key={i} style={{ display: 'flex', gap: 7, marginBottom: 3 }}>
          <span style={{ color: '#E5A02B', fontWeight: 700, flexShrink: 0 }}>•</span>
          <span dangerouslySetInnerHTML={{ __html: inner }} />
        </div>;
      }
      if (line.startsWith('🔴') || line.startsWith('🟡') || line.startsWith('🏭') || line.startsWith('🏆') || line.startsWith('🥇') || line.startsWith('🥈') || line.startsWith('🥉')) {
        const inner = line.replace(/\*\*([^*]+)\*\*/g, (_, t) => `<strong>${t}</strong>`);
        return <div key={i} style={{ marginBottom: 4 }} dangerouslySetInnerHTML={{ __html: inner }} />;
      }
      const parts = line.replace(/\*\*([^*]+)\*\*/g, (_, t) => `<strong>${t}</strong>`);
      return line ? <div key={i} style={{ marginBottom: 3 }} dangerouslySetInnerHTML={{ __html: parts }} /> : <div key={i} style={{ marginBottom: 6 }} />;
    });
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, height: 'calc(100vh - 120px)', animation: 'fadeIn 0.3s ease' }}>
      {/* Chat Panel */}
      <div style={{ display: 'flex', flexDirection: 'column', background: '#fff', border: '1px solid #E9DCC3', borderRadius: 16, overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #E9DCC3', background: 'linear-gradient(135deg, #513B28, #302A24)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: 'rgba(229,160,43,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BrainCircuit size={22} style={{ color: '#E5A02B' }} />
            </div>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: '#FFFAF0' }}>IndianMart AI Advisor</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#9aaa70', animation: 'pulse 2s infinite' }} />
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#E9DCC3' }}>Your intelligent business companion · Powered by Gemini</span>
              </div>
            </div>
          </div>
          <button onClick={clearChat} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8, color: '#E9DCC3', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: 11.5, transition: 'background 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
          >
            <RotateCcw size={12} /> Clear
          </button>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {messages.map(msg => (
            <div key={msg.id} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: msg.role === 'user' ? 'linear-gradient(135deg, #E5A02B, #C98219)' : 'linear-gradient(135deg, #513B28, #302A24)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {msg.role === 'user'
                  ? <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: '#FFFAF0' }}>A</span>
                  : <BrainCircuit size={16} style={{ color: '#E5A02B' }} />}
              </div>
              <div style={{ maxWidth: '78%', background: msg.role === 'user' ? 'linear-gradient(135deg, #E5A02B, #C98219)' : '#FFFAF0', borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px', padding: '12px 16px', border: msg.role === 'user' ? 'none' : '1px solid #E9DCC3' }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, lineHeight: 1.6, color: msg.role === 'user' ? '#FFFAF0' : '#302A24' }}>
                  {renderMessage(msg.content)}
                </div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10.5, color: msg.role === 'user' ? 'rgba(255,250,240,0.7)' : '#9d8f7e', marginTop: 6, textAlign: msg.role === 'user' ? 'right' : 'left' }}>
                  {new Date(msg.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #513B28, #302A24)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <BrainCircuit size={16} style={{ color: '#E5A02B' }} />
              </div>
              <div style={{ background: '#FFFAF0', borderRadius: '14px 14px 14px 4px', padding: '14px 18px', border: '1px solid #E9DCC3' }}>
                <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: '#E5A02B', animation: `bounce ${0.6 + i * 0.15}s ease-in-out infinite alternate` }} />
                  ))}
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A', marginLeft: 6 }}>Analysing your business data…</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div style={{ padding: '14px 16px', borderTop: '1px solid #E9DCC3', background: '#FFFAF0' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about your business… (Enter to send, Shift+Enter for new line)"
              rows={2}
              style={{ flex: 1, padding: '10px 14px', border: '1.5px solid #E9DCC3', borderRadius: 10, fontFamily: "'Poppins', sans-serif", fontSize: 13.5, color: '#302A24', background: '#fff', outline: 'none', resize: 'none', lineHeight: 1.5, transition: 'border-color 0.15s' }}
              onFocus={e => { e.currentTarget.style.borderColor = '#E5A02B'; }}
              onBlur={e => { e.currentTarget.style.borderColor = '#E9DCC3'; }}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || loading}
              style={{ width: 44, height: 44, borderRadius: 10, background: input.trim() && !loading ? '#E5A02B' : '#E9DCC3', border: 'none', cursor: input.trim() && !loading ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.15s', flexShrink: 0 }}
              onMouseEnter={e => { if (input.trim() && !loading) e.currentTarget.style.background = '#C98219'; }}
              onMouseLeave={e => { if (input.trim() && !loading) e.currentTarget.style.background = '#E5A02B'; }}
            >
              <Send size={18} style={{ color: input.trim() && !loading ? '#FFFAF0' : '#9d8f7e' }} />
            </button>
          </div>
          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 10.5, color: '#9d8f7e', marginTop: 6, textAlign: 'center' }}>
            🤖 AI responses are advisory only and do not modify your business records
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'auto' }}>
        {/* AI Insights */}
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid #E9DCC3', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Lightbulb size={15} style={{ color: '#E5A02B' }} />
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: '#302A24' }}>AI Insights</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {INSIGHT_CARDS.map((card, i) => (
              <div key={i} style={{ padding: '12px 16px', borderBottom: i < INSIGHT_CARDS.length - 1 ? '1px solid #FFFAF0' : 'none', cursor: 'pointer', transition: 'background 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#FFFAF0')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <div style={{ display: 'flex', gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>{card.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#302A24', marginBottom: 3 }}>{card.title}</div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#78845A', lineHeight: 1.4 }}>{card.message}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Suggested Questions */}
        <div style={{ background: '#fff', border: '1px solid #E9DCC3', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid #E9DCC3', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={15} style={{ color: '#E5A02B' }} />
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: '#302A24' }}>Try Asking</span>
          </div>
          <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 5 }}>
            {SUGGESTED_QUESTIONS.map((q, i) => (
              <button key={i} onClick={() => sendMessage(q.text)}
                style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 10px', background: '#FFFAF0', border: '1px solid #E9DCC3', borderRadius: 8, cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s', width: '100%' }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#FFF4DC'; (e.currentTarget as HTMLButtonElement).style.borderColor = '#E5A02B'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#FFFAF0'; (e.currentTarget as HTMLButtonElement).style.borderColor = '#E9DCC3'; }}
              >
                <span style={{ fontSize: 16, flexShrink: 0 }}>{q.icon}</span>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, color: '#513B28', lineHeight: 1.3 }}>{q.text}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Business Snapshot */}
        <div style={{ background: 'linear-gradient(135deg, #513B28, #302A24)', borderRadius: 14, padding: '16px' }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 700, color: '#E5A02B', marginBottom: 12 }}>📊 Business Snapshot</div>
          {[
            { label: 'Total Products', value: products.length, icon: <Package size={13} /> },
            { label: 'Today\'s Revenue', value: formatCurrencyShort(recentSales.reduce((s, r) => s + r.total, 0)), icon: <IndianRupee size={13} /> },
            { label: 'Active Customers', value: customers.length, icon: <Users size={13} /> },
            { label: 'Low Stock Items', value: products.filter(p => p.quantity <= p.minStockLevel).length, icon: <AlertTriangle size={13} /> },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#E9DCC3' }}>
                {item.icon}
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5 }}>{item.label}</span>
              </div>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700, color: '#F1C66A' }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIAdvisorPage;
