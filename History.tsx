import { motion } from "framer-motion";

export default function History() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 className="text-3xl font-bold text-blue-600 mb-4">History</h2>
      <img src="https://source.unsplash.com/800x400/?history" className="rounded-lg mb-4"/>
      <p>The Internet started as ARPANET and evolved globally.</p>
    </motion.div>
  );
}
