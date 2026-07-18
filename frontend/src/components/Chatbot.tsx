import axios from "axios";
import { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  Headset,
} from 'lucide-react';

type Msg = {
  id: number;
  from: 'bot' | 'user';
  text: string;
  options?: string[];
};

type Rule = {
  match: string[];
  reply: string;
  options?: string[];
};

const rules: Rule[] = [
  {
    match: ['cashless', 'network', 'hospital', 'hospital list'],
    reply:
      "Cashless treatment is available at 11,000+ network hospitals across 800+ cities, including Apollo, Fortis, Manipal and Max Healthcare. Just show your Sahyog e-card at admission and we settle the bill directly — most approvals come through in under 3 hours. You can search hospitals by pincode in the 'Find hospital' section on this page.",
    options: ['How do I claim?', 'What is covered?', 'Talk to a human'],
  },
  {
    match: ['claim', 'claim process', 'how to claim', 'reimburse', 'reimbursement'],
    reply:
      "Filing a claim is simple:\n\n1. Tap 'Claim' in the app or call your care manager\n2. For cashless, we send pre-authorisation directly to the hospital\n3. Most cashless approvals arrive in under 3 hours\n\nFor reimbursement claims, upload your bills in the member portal and the average turnaround is 7 working days.",
    options: ['Cashless hospitals near me', 'Claim settlement ratio', 'Talk to a human'],
  },
  {
    match: ['premium', 'price', 'cost', 'quote', 'how much', 'expensive', 'afford'],
    reply:
      "Premiums depend on your age, sum insured and plan type. Plans start at just ₹499/month (₹17/day). You can save up to 15% with a 2-year lock-in and also claim tax deductions under Section 80D (up to ₹25,000, or ₹50,000 for senior citizens). Want an exact number?",
    options: ['Get a quote', 'What affects my premium?', 'Tax benefits'],
  },
  {
    match: ['pre-existing', 'diabetes', 'bp', 'blood pressure', 'hypertension', 'asthma', 'thyroid'],
    reply:
      "Yes — pre-existing conditions like diabetes, BP and thyroid are covered after a waiting period of 24 to 36 months on most plans. Our Senior Citizen plan covers select pre-existing conditions from Day 1 (look for the star mark). Always declare your full medical history at purchase for smooth claims.",
    options: ['Best plan for seniors', 'Waiting periods', 'Talk to a human'],
  },
  {
    match: ['senior', 'parent', 'elderly', 'old age', '60', 'retired'],
    reply:
      "Our Senior Citizen plan is built for adults over 60: no medical test up to age 65, select pre-existing conditions covered from Day 1, cataract and joint replacement cover, home healthcare visits, and a dedicated care manager. Starting at ₹1,249/month.",
    options: ['Get a quote', 'Pre-existing cover', 'Network hospitals'],
  },
  {
    match: ['family', 'spouse', 'child', 'children', 'kids', 'newborn', 'maternity', 'baby'],
    reply:
      "The Family Floater plan covers the whole family under one sum insured — add parents, spouse and children. It includes maternity & newborn cover, free child check-ups, and a restore benefit that auto-refills if you use up your cover. Starting at ₹899/month.",
    options: ['Get a quote', 'Maternity plan', 'Add a family member'],
  },
  {
    match: ['critical', 'cancer', 'heart attack', 'kidney', 'stroke', 'illness'],
    reply:
      "The Critical Illness plan pays a fixed lump-sum on diagnosis of 20+ critical illnesses like cancer, heart attack and kidney failure. The money is yours to use however you need — treatment, household bills, or income support. Starting at ₹349/month.",
    options: ['Get a quote', 'What illnesses are covered?', 'Talk to a human'],
  },
  {
    match: ['80d', 'tax', 'deduction', 'tax benefit', 'tax save'],
    reply:
      "Yes! Premiums paid for self, spouse and children qualify for a deduction under Section 80D up to ₹25,000/year (₹50,000 if you or your spouse is a senior citizen). An additional ₹50,000 is available for premiums paid for parents. Keep your premium receipt for filing.",
    options: ['Get a quote', 'How is premium calculated?', 'Talk to a human'],
  },
  {
    match: ['renew', 'renewal', 'missed', 'grace', 'lapse', 'expiry', 'expired'],
    reply:
      "You get a 30-day grace period from your renewal date during which your cover continues. Renew within the grace period and there's no break in cover or fresh waiting periods. After 30 days the policy lapses and you'll need to buy fresh. You can renew from the member portal in under a minute.",
    options: ['Renew my policy', 'Talk to a human'],
  },
  {
    match: ['cancel', 'refund', 'free look', 'money back'],
    reply:
      "You can cancel anytime within the first 15 days for a full refund (free-look period). After that, premiums are refunded on a short-rate basis for the unused policy period. Just raise a cancellation request from the member portal or call 1800-200-4567.",
    options: ['Talk to a human', 'Renewal policy'],
  },
  {
    match: ['covered', 'cover', 'what is included', 'benefits', 'inclusions'],
    reply:
      "Our plans cover hospitalisation, day-care procedures, pre & post hospitalisation expenses, ambulance, annual health check-ups, and more. Optional add-ons include personal accident, OPD and international cover. Coverage varies by plan — I can help you compare.",
    options: ['Compare plans', 'Get a quote', 'Pre-existing cover'],
  },
  {
    match: ['settlement', 'ratio', 'success rate', 'how fast', 'track record'],
    reply:
      "Our cashless claim settlement ratio is 96.8% for FY 2024-25, settled on average within 3 hours. For reimbursement claims, the average turnaround is 7 working days. We publish audited claim data every quarter on our transparency page.",
    options: ['How do I claim?', 'Talk to a human'],
  },
  {
    match: ['human', 'agent', 'call', 'talk', 'representative', 'phone', 'speak'],
    reply:
      "I'll connect you with a real person. Our care team is available Mon–Sat, 9 AM to 8 PM IST. You can:\n\n• Call 1800-200-4567 (toll-free)\n• Or leave your number and a care manager will call you back within 1 working day.",
    options: ['Get a callback', 'Get a quote'],
  },
  {
    match: ['callback', 'call back', 'call me'],
    reply:
      "Great! Please tap 'Get a quote' below and fill in your details. A care manager will call you within 1 working day on the number you provide. No spam, we promise.",
    options: ['Get a quote', 'Talk to a human'],
  },
  {
    match: ['travel', 'schengen', 'visa', 'abroad', 'international', 'overseas'],
    reply:
      "Our Travel Insurance plan is Schengen-compliant and covers medical emergencies abroad, trip cancellation, lost baggage and 24x7 global assistance. Starting at just ₹89. Perfect for your next trip!",
    options: ['Get a quote', 'Other plans'],
  },
  {
    match: ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good evening'],
    reply:
      "Namaste! I'm Sahyog, your insurance assistant. I can help you with plans, premiums, claims, cashless hospitals and more. What would you like to know?",
    options: ['Find a plan', 'How do claims work?', 'Cashless hospitals'],
  },
];

const fallback: Rule = {
  match: [],
  reply:
    "I'm not quite sure about that, but I can help with plans, premiums, claims, cashless hospitals, pre-existing conditions, renewals and tax benefits. Try one of the options below, or I can connect you with a human agent.",
  options: ['Find a plan', 'How do claims work?', 'Cashless hospitals', 'Talk to a human'],
};

function findReply(input: string): Rule {
  const text = input.toLowerCase();
  let best: { rule: Rule; score: number } = { rule: fallback, score: 0 };
  for (const rule of rules) {
    for (const kw of rule.match) {
      if (text.includes(kw)) {
        const score = kw.length;
        if (score > best.score) best = { rule, score };
      }
    }
  }
  return best.rule;
}


export default function Chatbot({ }: { onGetQuote: () => void }) {
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Msg[]>([]);  
  const idRef = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [chatEnded, setChatEnded] = useState(false);
  const [showNewChatPrompt, setShowNewChatPrompt] =useState(false);
  const [customerId, setCustomerId] = useState<number | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  useEffect(() => {
    if (!open && messages.length > 1) setUnread(true);
    if (open) setUnread(false);
  }, [open, messages.length]);

  const [registered, setRegistered] = useState(false);

const [customer, setCustomer] = useState({
  name: '',
  age: '',
  phone: '',
});

  const registerUser = async () => {

  if (!customer.name.trim()) {
    alert("Please enter your name");
    return;
  }

  if (!customer.age.trim()) {
    alert("Please enter your age");
    return;
  }

  if (!customer.phone.match(/^[0-9]{10}$/)) {
    alert("Enter a valid 10-digit phone number");
    return;
  }

  try {

    const res = await axios.post(
      "https://sahyog-care.onrender.com/register",
      customer
    );

    setCustomerId(res.data.customerId);

    setRegistered(true);

    setMessages([
      {
        id: idRef.current++,
        from: "bot",
        text: `Hi ${customer.name}! 👋

Welcome to Sahyog Care.

How can I help you today?`,
        options: [
          "Find a plan",
          "How do claims work?",
          "Cashless hospitals",
          "Pre-existing cover",
        ],
      },
    ]);

  } catch (err) {
    console.error(err);
    alert("Unable to register customer.");
  }

};

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const lower = trimmed.toLowerCase();

const endWords = [
  "thanks",
  "thank you",
  "thankyou",
  "thx",
  "ty",
  "ok thanks",
  "thanks a lot",
];

if (endWords.some(word => lower.includes(word))) {
  const userMsg: Msg = {
    id: idRef.current++,
    from: "user",
    text: trimmed,
  };

  setMessages(m => [
    ...m,
    userMsg,
    {
      id: idRef.current++,
      from: "bot",
      text: "😊 Thank you for contacting Sahyog Care.\n\nOur representative will contact you shortly.\n\nHave a great day!",
    },
  ]);

  if (customerId) {
  axios.post("https://sahyog-care.onrender.com/message", {
    customer_id: customerId,
    sender: "user",
    message: trimmed,
  }).catch(console.error);

  axios.post("https://sahyog-care.onrender.com/message", {
    customer_id: customerId,
    sender: "bot",
    message: "Thank you for contacting Sahyog Care. Our representative will contact you shortly. Have a great day!",
  }).catch(console.error);
}

  setInput("");
  setChatEnded(true);
  return;
}
    const userMsg: Msg = { id: idRef.current++, from: 'user', text: trimmed };
    setMessages((m) => [...m, userMsg]);
    if (customerId) {
  axios.post("https://sahyog-care.onrender.com/message", {
    customer_id: customerId,
    sender: "user",
    message: trimmed,
  }).catch(console.error);
}
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const rule = findReply(trimmed);
      const botMsg: Msg = {
        id: idRef.current++,
        from: 'bot',
        text: rule.reply,
        options: rule.options,
      };
      setTyping(false);
      setMessages((m) => [...m, botMsg]);
      if (customerId) {
  axios.post("https://sahyog-care.onrender.com/message", {
    customer_id: customerId,
    sender: "bot",
    message: botMsg.text,
  }).catch(console.error);
}
    }, 650 + Math.random() * 500);
  };


  const startNewChat = () => {
  setRegistered(false);
  setChatEnded(false);

  setCustomer({
    name: "",
    age: "",
    phone: "",
  });

  setMessages([]);
  setInput("");
  setTyping(false);
  setUnread(false);

  idRef.current = 1;

  setShowNewChatPrompt(false);
  setOpen(true);
};

  return (
  <>
    {/* Launcher */}
    <button
    onClick={() => {
  if (!open && chatEnded) {
    setShowNewChatPrompt(true);
    return;
  }

  setOpen((v) => !v);
}}
      className={`group fixed bottom-5 right-5 z-[90] flex h-14 w-14 items-center justify-center rounded-full shadow-lift transition-all duration-300 hover:scale-105 sm:bottom-6 sm:right-6 ${
        open
          ? "bg-ink-800 text-white rotate-90"
          : "bg-gradient-to-br from-saffron-500 to-rose-500 text-white"
      }`}
      aria-label={open ? "Close chat" : "Open chat"}
    >
      {!open && unread && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4">
          <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-rose-400" />
          <span className="relative inline-flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
            1
          </span>
        </span>
      )}

      {open ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}

      {!open && (
        <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-lg bg-ink-900 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-soft transition-opacity group-hover:opacity-100 sm:block">
          Chat with us
        </span>
      )}
    </button>

    {open && (
      <div className="fixed bottom-24 right-3 z-[90] flex h-[min(560px,calc(100vh-7rem))] w-[min(380px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-lift sm:right-6 animate-slide-in">

        {/* Header */}
        <div className="relative flex items-center gap-3 bg-gradient-to-br from-ink-900 to-ink-800 px-5 py-4 text-white">

          <div className="absolute inset-0 opacity-10">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(255,255,255,.6) 1px, transparent 0)",
                backgroundSize: "20px 20px",
              }}
            />
          </div>

          <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500 to-rose-500">
            <Headset className="h-5 w-5 text-white" />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-1.5 font-semibold">
              Sahyog Assistant
              <Sparkles className="h-4 w-4 text-saffron-400" />
            </div>

            <div className="text-xs text-gray-300">
              Online • replies in seconds
            </div>
          </div>

          <button onClick={() => setOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Registration */}
        {!registered ? (
          <div className="flex-1 flex flex-col justify-center p-6">

            <h2 className="text-2xl font-bold text-center">
              Welcome 👋
            </h2>

            <p className="text-center text-gray-500 mt-2">
              Please enter your details.
            </p>

            <div className="mt-6 space-y-4">

              <input
                placeholder="Full Name"
                value={customer.name}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    name: e.target.value,
                  })
                }
                className="border rounded-xl px-4 py-3"
              />

              <input
                type="number"
                placeholder="Age"
                value={customer.age}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    age: e.target.value,
                  })
                }
                className="border rounded-xl px-4 py-3"
              />

              <input
                placeholder="Phone Number"
                value={customer.phone}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    phone: e.target.value,
                  })
                }
                className="border rounded-xl px-4 py-3"
              />

              <button
                onClick={registerUser}
                className="rounded-xl bg-ink-900 text-white py-3 font-semibold"
              >
                Continue
              </button>

            </div>
          </div>
        ) : (
          <>
            {/* Chat Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto bg-ink-50/50 px-4 py-4 space-y-4"
            >

              {messages.map((m) => (
                <div key={m.id}>
                  <div
                    className={`flex items-start gap-2 ${
                      m.from === 'bot' ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full ${
                        m.from === 'bot'
                          ? 'bg-gradient-to-br from-saffron-500 to-rose-500 text-white'
                          : 'bg-gray-300 text-gray-700'
                      }`}
                    >
                      {m.from === 'bot' ? <Bot className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                    </div>

                    <div
                      className={`rounded-xl px-4 py-2 ${
                        m.from === 'bot'
                          ? 'bg-white text-gray-900 shadow-sm'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      {m.text.split('\n').map((line, idx) => (
                        <p key={idx}>{line}</p>
                      ))}

                      {m.options && m.options.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {m.options.map((opt, idx) => (
                            <button
                              key={idx}
                              onClick={() => send(opt)}
                              className="rounded-full bg-ink-900 text-white px-3 py-1 text-sm"
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex items-center gap-2">
                  <Bot className="h-4 w-4" />
                  <span>Typing...</span>
                </div>
              )}

            </div>

            {/* Input */}
            <div className="border-t border-ink-100 bg-white p-3">

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="flex gap-2"
              >

                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 rounded-full border px-4 py-2"
                />

                <button
                  type="submit"
                  disabled={!input.trim() || chatEnded}                  
                  className="h-10 w-10 rounded-full bg-ink-900 text-white flex items-center justify-center"
                >
                  <Send className="h-4 w-4" />
                </button>

              </form>

              <p className="mt-2 text-center text-[11px] text-gray-400">
                Powered by Sahyog Care · For emergencies call 1800-200-4567
              </p>

            </div>
          </>
        )}
      </div>
    )}
    {showNewChatPrompt && (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40">
    <div className="w-80 rounded-2xl bg-white p-6 shadow-xl">

      <h3 className="text-lg font-semibold">
        Start a new chat?
      </h3>

      <p className="mt-2 text-sm text-gray-600">
        Your previous conversation has ended.
        Would you like to start a new chat?
      </p>

      <div className="mt-6 flex justify-end gap-3">

        <button
          onClick={() => {
            setShowNewChatPrompt(false);
          }}
          className="rounded-lg border px-4 py-2"
        >
          No
        </button>

        <button
          onClick={startNewChat}
          className="rounded-lg bg-ink-900 px-4 py-2 text-white"
        >
          Yes
        </button>

      </div>
    </div>
  </div>
)}
  </>
  );
}