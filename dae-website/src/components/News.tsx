'use client';

import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Eye, TrendingUp } from 'lucide-react';

const newsData = [
  {
    id: 1,
    title: "Чрезвычайные ситуации создают условия опасные для жизни",
    excerpt: "Инклюзивный центр продвижения ЗОЖ начал проводить занятия по приобретению навыков и правил безопасности в сложных ситуациях.",
    date: "15.10.2025",
    category: "ЗОЖ",
    image: "/images/vr-training.jpg",
    views: 245,
    featured: true
  },
  {
    id: 2,
    title: "Первый в стране Инклюзивный центр продвижения здорового образа жизни открыли в Бресте",
    excerpt: "Центр создан в рамках реализации Инициативы «Инклюзивный центр продвижения ЗОЖ» проекта БЕЛМЕД.",
    date: "03.09.2019",
    category: "Новости",
    image: "/images/center-opening.jpg",
    views: 523,
    featured: false
  },
  {
    id: 3,
    title: "Первый шаг к сотрудничеству",
    excerpt: "Реализуя проект «Безбарьерная среда возможностей» Посольства США в РБ, в рамках совместного плана нашей работы с государственными структурами.",
    date: "12.10.2025",
    category: "Проекты",
    image: "/images/cooperation.jpg",
    views: 189,
    featured: false
  }
];

export default function News() {
  return (
    <section id="news" className="relative py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-64 -right-64 w-[600px] h-[600px] bg-primary-100/30 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent-100 text-accent-700 rounded-full text-sm font-semibold mb-4"
          >
            <TrendingUp className="w-4 h-4" />
            <span>Последние обновления</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent"
          >
            Новости и события
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Следите за нашими достижениями и новыми проектами
          </motion.p>
        </div>

        {/* Featured Article */}
        {newsData[0] && (
          <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto mb-12"
          >
            <motion.div
              whileHover={{ y: -8, scale: 1.01 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
            >
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image */}
                <div className="relative h-80 md:h-auto overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full bg-gradient-to-br from-primary-200 via-accent-200 to-primary-300"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  
                  {/* Badge */}
                  <motion.span
                    initial={{ x: -100 }}
                    whileInView={{ x: 0 }}
                    className="absolute top-6 left-6 px-4 py-2 bg-accent-500 text-white text-sm font-semibold rounded-full shadow-lg"
                  >
                    Главная новость
                  </motion.span>

                  {/* Views */}
                  <div className="absolute top-6 right-6 flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                    <Eye className="w-4 h-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700">
                      {newsData[0].views}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                    <Calendar className="w-4 h-4" />
                    <time>{newsData[0].date}</time>
                    <span className="w-1 h-1 rounded-full bg-gray-400" />
                    <span className="text-primary-600 font-medium">
                      {newsData[0].category}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 group-hover:text-primary-600 transition-colors duration-300">
                    {newsData[0].title}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {newsData[0].excerpt}
                  </p>

                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-primary-600 font-semibold group/btn self-start"
                  >
                    Читать далее
                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.article>
        )}

        {/* News Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {newsData.slice(1).map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <motion.div
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full bg-gradient-to-br from-blue-200 via-green-200 to-blue-300"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Category Badge */}
                  <motion.span
                    initial={{ x: -100 }}
                    whileInView={{ x: 0 }}
                    className="absolute top-4 left-4 px-3 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full"
                  >
                    {article.category}
                  </motion.span>

                  {/* Views */}
                  {article.views && (
                    <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <Eye className="w-3 h-3 text-gray-600" />
                      <span className="text-xs font-medium text-gray-700">
                        {article.views}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <Calendar className="w-3 h-3" />
                    <time>{article.date}</time>
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary-600 transition-colors duration-300 line-clamp-2 flex-1">
                    {article.title}
                  </h3>

                  <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                    {article.excerpt}
                  </p>

                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-primary-600 font-semibold text-sm group/btn mt-auto"
                  >
                    Читать далее
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </div>

                {/* Decorative bottom line */}
                <motion.div
                  className="h-1 bg-gradient-to-r from-primary-600 to-accent-600"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                />
              </motion.div>
            </motion.article>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Посмотреть все новости
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

