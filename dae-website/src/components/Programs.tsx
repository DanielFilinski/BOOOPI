'use client';

import { motion } from 'framer-motion';
import { Theater, Palette, Bike, Users, ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';

const programs = [
  {
    id: 1,
    title: "Непратаптаны шлях",
    subtitle: "Международный театральный фестиваль",
    description: "Один из самых успешных международных проектов. 15 лет фестиваль особых театров в Бресте собирает 250 гостей и 10-13 коллективов из разных стран.",
    icon: Theater,
    gradient: "from-purple-500 to-pink-500",
    bgColor: "from-purple-50 to-pink-50",
    features: ["Театральная мастерская", "Международное участие", "Ежегодный фестиваль"]
  },
  {
    id: 2,
    title: "КерамАрт",
    subtitle: "Керамическая мастерская",
    description: "Трудовая реабилитация через творчество. Профессионалы из Швеции делятся своим огромным опытом. Керамическая мастерская в г. Бресте.",
    icon: Palette,
    gradient: "from-orange-500 to-red-500",
    bgColor: "from-orange-50 to-red-50",
    features: ["Обучение керамике", "Трудоустройство", "Международный опыт"]
  },
  {
    id: 3,
    title: "РаДея",
    subtitle: "Велоклуб трех возрастов",
    description: "На велосипедах к здоровью и долголетию! ИнваЭко туризм с 1999 года. Более 15 малых грантов и веломарафонов по реабилитации через экологическую пропаганду.",
    icon: Bike,
    gradient: "from-green-500 to-teal-500",
    bgColor: "from-green-50 to-teal-50",
    features: ["Велопробеги", "Экотуризм", "ЗОЖ активности"]
  },
  {
    id: 4,
    title: "Медиаклуб Погляд",
    subtitle: "Фото и видео творчество",
    description: "Долгожданный первый фестиваль любительских видеофильмов. Создание и развитие фото-видео клуба для реализации творческого потенциала.",
    icon: Users,
    gradient: "from-blue-500 to-cyan-500",
    bgColor: "from-blue-50 to-cyan-50",
    features: ["Фотография", "Видеосъемка", "Творческие фестивали"]
  },
];

export default function Programs() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="programs" className="relative py-24 overflow-hidden bg-gradient-to-b from-white to-gray-50">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary-400/30 rounded-full"
            animate={{
              x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
              y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
            }}
            transition={{
              duration: Math.random() * 20 + 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4"
          >
            <Sparkles className="w-4 h-4" />
            <span>Наши программы</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent"
          >
            Программы и проекты
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Реабилитация через искусство, спорт и творчество. Помогаем людям раскрыть свой потенциал.
          </motion.p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {programs.map((program, idx) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onHoverStart={() => setHoveredId(program.id)}
              onHoverEnd={() => setHoveredId(null)}
              className="group relative"
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                className={`relative bg-gradient-to-br ${program.bgColor} rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden h-full flex flex-col`}
              >
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
                    backgroundSize: '30px 30px'
                  }} />
                </div>

                {/* Animated gradient overlay */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${program.gradient} opacity-0`}
                  animate={{ opacity: hoveredId === program.id ? 0.05 : 0 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon */}
                  <motion.div
                    animate={{
                      scale: hoveredId === program.id ? 1.1 : 1,
                      rotate: hoveredId === program.id ? 10 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="mb-6"
                  >
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${program.gradient} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow`}>
                      <program.icon className="w-10 h-10 text-white" />
                    </div>
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 group-hover:text-primary-600 transition-colors">
                    {program.title}
                  </h3>

                  {/* Subtitle */}
                  <p className={`text-sm font-semibold mb-4 bg-gradient-to-r ${program.gradient} bg-clip-text text-transparent`}>
                    {program.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-gray-600 mb-6 leading-relaxed flex-1">
                    {program.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {program.features.map((feature, featureIdx) => (
                      <motion.div
                        key={featureIdx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 + featureIdx * 0.1 }}
                        className="flex items-center gap-2"
                      >
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${program.gradient}`} />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 font-semibold group/btn text-gray-800 hover:text-primary-600 transition-colors mt-auto"
                  >
                    Узнать больше
                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </div>

                {/* Decorative corner accent */}
                <motion.div
                  animate={{
                    scale: hoveredId === program.id ? 1 : 0,
                    opacity: hoveredId === program.id ? 1 : 0,
                  }}
                  className={`absolute top-4 right-4 w-3 h-3 rounded-full bg-gradient-to-br ${program.gradient}`}
                />
                
                {/* Bottom decorative line */}
                <motion.div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${program.gradient}`}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-br from-primary-600 to-accent-600 rounded-3xl p-10 md:p-16 text-white text-center shadow-2xl relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }} />
            </div>

            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Присоединяйтесь к нам!
              </h3>
              <p className="text-blue-100 mb-8 text-lg max-w-2xl mx-auto">
                Более 25 лет мы реализуем программы реабилитации через искусство, спорт и творчество
              </p>
              <motion.a
                href="#contacts"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block px-8 py-4 bg-white text-primary-700 rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                Стать участником
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

