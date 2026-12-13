import { motion } from "framer-motion";

function NotFoundPage() {
  return (
    <main className="d-flex align-items-center justify-content-center min-vh-100 bg-light text-center p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="display-1 fw-bold mb-4">404</h1>
        <p className="lead text-muted mb-4">
          Üzgünüz, aradığınız sayfa bulunamadı.
        </p>
        <a href={import.meta.env.BASE_URL} className="btn btn-primary">Ana Sayfaya Dön</a>
      </motion.div>
    </main>
  );
}

export default NotFoundPage;
