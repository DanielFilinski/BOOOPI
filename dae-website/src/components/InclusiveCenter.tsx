'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle, Dumbbell, TreesIcon as Tree, Users, Bike, Heart } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: "Адрес",
    content: "ул. Мошенского, 66, г. Брест",
    gradient: "from-blue-500 to-blue-600",
    href: "https://maps.google.com/?q=52.1123142,23.7774555"
  },
  {
    icon: Phone,
    title: "Телефон",
    content: "+375 33 390 14 14",
    gradient: "from-green-500 to-green-600",
    href: "tel:+375333901414"
  },
  {
    icon: Clock,
    title: "Режим работы",
    content: "Ежедневно с 11:00 до 19:00",
    gradient: "from-purple-500 to-purple-600"
  },
  {
    icon: Mail,
    title: "Email",
    content: "shmyga_ivan@mail.ru",
    gradient: "from-orange-500 to-orange-600",
    href: "mailto:shmyga_ivan@mail.ru"
  }
];

const facilities = [
  { name: "Уличные тренажеры", icon: Dumbbell },
  { name: "Волейбол и бочча", icon: Users },
  { name: "Шоудаун (теннис для слепых)", icon: CheckCircle },
  { name: "Детские площадки", icon: Tree },
  { name: "Велодорожка", icon: Bike },
  { name: "Мастер-классы по ЗОЖ", icon: Heart }
];

export default function InclusiveCenter() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section 
      ref={ref} 
      id="center"
      className="relative py-24 overflow-hidden bg-gradient-to-b from-white via-blue-50/50 to-white"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -top-32 -right-32 w-96 h-96 bg-accent-200/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-32 -left-32 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          style={{ opacity }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-block"
            >
              <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
                Инклюзивный центр продвижения ЗОЖ
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent"
            >
              Первый в стране центр
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              Созданный для всех желающих вести здоровый и активный образ жизни. 
              Вход свободный!
            </motion.p>
          </div>

          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16"
          >
            {[1, 2, 3].map((idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03, y: -5 }}
                className="relative h-64 rounded-2xl overflow-hidden shadow-xl group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/80 to-accent-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    className="text-white text-center"
                  >
                    <p className="text-lg font-semibold">Инклюзивный центр</p>
                  </motion.div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-green-200" />
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Info Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((item, idx) => (
              <motion.a
                key={idx}
                href={item.href}
                target={item.href?.startsWith('http') ? '_blank' : undefined}
                rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className={`group bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ${item.href ? 'cursor-pointer' : ''}`}
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}
                  >
                    <item.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1 group-hover:text-primary-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Facilities Section */}
          <motion.div
            style={{ y }}
            className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 rounded-3xl p-10 md:p-16 text-white shadow-2xl overflow-hidden"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }} />
            </div>

            <div className="relative z-10">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-4 text-center"
              >
                Что мы предлагаем
              </motion.h3>
              
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-center text-blue-100 mb-12 text-lg"
              >
                Современное оборудование и профессиональные инструкторы
              </motion.p>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {facilities.map((facility, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="group bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/20"
                  >
                    <div className="flex items-center gap-3">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0"
                      >
                        <facility.icon className="w-5 h-5" />
                      </motion.div>
                      <p className="font-semibold text-sm">{facility.name}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="text-center mt-12"
              >
                <motion.a
                  href="#contacts"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block px-8 py-4 bg-white text-primary-700 rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  Записаться на занятие
                </motion.a>
              </motion.div>
            </div>

            {/* Decorative circles */}
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"
            />
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

