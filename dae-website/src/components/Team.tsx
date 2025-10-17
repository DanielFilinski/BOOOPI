'use client';

import { motion } from 'framer-motion';
import { Mail, Award, Users } from 'lucide-react';

const teamMembers = [
  {
    id: 1,
    name: "Шмыга Иван Васильевич",
    role: "Председатель совета БОООПИ «Инвалид и среда»",
    email: "shmyga_ivan@mail.ru",
    gradient: "from-blue-500 to-cyan-500",
    description: "Основатель и вдохновитель организации. Более 25 лет помогает людям с инвалидностью."
  },
  {
    id: 2,
    name: "Дедок Андрей Владимирович",
    role: "Главный бухгалтер БОООПИ «Инвалид и среда»",
    email: "andrey@daebrest.by",
    gradient: "from-green-500 to-teal-500",
    description: "Обеспечивает финансовую стабильность и прозрачность всех проектов организации."
  },
  {
    id: 3,
    name: "Борисов Василий Васильевич",
    role: "Руководитель «КерамАрт»",
    email: "cmibrest@yandex.ru",
    gradient: "from-orange-500 to-red-500",
    description: "Развивает программу трудовой реабилитации через керамическое мастерство."
  },
  {
    id: 4,
    name: "Болденко Валентин Васильевич",
    role: "Председатель велоклуба трех возрастов «РаДея»",
    email: "52brestby@gmail.com",
    gradient: "from-purple-500 to-pink-500",
    description: "Организует велопробеги и экологические программы для всех возрастов."
  }
];

export default function Team() {
  return (
    <section id="team" className="relative py-24 bg-gradient-to-b from-white to-blue-50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-96 h-96 bg-accent-200/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent-100 text-accent-700 rounded-full text-sm font-semibold mb-4"
          >
            <Users className="w-4 h-4" />
            <span>Познакомьтесь с нами</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent"
          >
            Наша команда
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Контактная информация руководителей и координаторов проектов
          </motion.p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {teamMembers.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                {/* Gradient overlay on hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Avatar */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="mb-6"
                  >
                    <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center shadow-lg mb-4 group-hover:shadow-xl transition-shadow`}>
                      <span className="text-white text-3xl font-bold">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </motion.div>

                  {/* Name */}
                  <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-primary-600 transition-colors">
                    {member.name}
                  </h3>

                  {/* Role */}
                  <div className="flex items-start gap-2 mb-4">
                    <Award className={`w-5 h-5 mt-0.5 flex-shrink-0 bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent`} />
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {member.role}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    {member.description}
                  </p>

                  {/* Email */}
                  <motion.a
                    href={`mailto:${member.email}`}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-primary-600 font-medium text-sm group/email"
                  >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${member.gradient} flex items-center justify-center`}>
                      <Mail className="w-4 h-4 text-white" />
                    </div>
                    <span className="group-hover/email:underline">{member.email}</span>
                  </motion.a>
                </div>

                {/* Decorative corner */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 + 0.3 }}
                  className={`absolute top-4 right-4 w-2 h-2 rounded-full bg-gradient-to-br ${member.gradient}`}
                />

                {/* Bottom decorative line */}
                <motion.div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${member.gradient}`}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Vision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 max-w-4xl mx-auto"
        >
          <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-10 md:p-16 text-white shadow-2xl overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }} />
            </div>

            {/* Quote */}
            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-6xl text-primary-400 mb-6 leading-none"
              >
                "
              </motion.div>

              <blockquote className="text-xl md:text-2xl font-light italic mb-8 leading-relaxed">
                Пусть равные возможности, теплота отношений, радость общения, 
                взаимопонимание и любовь друг к другу будут девизом Инклюзивного 
                центра на многие годы!
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                  <span className="text-white font-bold">ИШ</span>
                </div>
                <div>
                  <p className="font-semibold">Иван Шмыга</p>
                  <p className="text-sm text-gray-400">Председатель совета</p>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-20 -right-20 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

