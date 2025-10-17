'use client';

import { motion } from 'framer-motion';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';

const footerLinks = {
  menu: [
    { name: 'Главная', href: '#hero' },
    { name: 'Новости', href: '#news' },
    { name: 'Партнеры и спонсоры', href: '#partners' },
    { name: 'Контакты', href: '#contacts' },
  ],
  programs: [
    { name: 'КерамАрт', href: '#keramart' },
    { name: 'Непратаптаны шлях', href: '#theatre' },
    { name: 'Экотуризм. ЗОЖ.', href: '#ecotourism' },
  ],
  clubs: [
    { name: 'Инклюзивный центр. ЗОЖ.', href: '#center' },
    { name: 'Медиаклуб "Погляд"', href: '#pogliad' },
    { name: 'Велоклуб "РаДея"', href: '#radeya' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: 'https://www.facebook.com/groups/354051395973681/', label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/invalid_i_sreda/', label: 'Instagram' },
  { icon: Mail, href: 'mailto:shmyga_ivan@mail.ru', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">И</span>
              </div>
              <div>
                <div className="font-bold text-lg">Инвалид и среда</div>
                <div className="text-xs text-gray-400">БОООПИ</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Брестское областное общественное объединение помощи инвалидам
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Menu Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-bold text-lg mb-4">Меню</h3>
            <ul className="space-y-2">
              {footerLinks.menu.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Programs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-bold text-lg mb-4">Программы</h3>
            <ul className="space-y-2">
              {footerLinks.programs.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Clubs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="font-bold text-lg mb-4">Клубы и центры</h3>
            <ul className="space-y-2">
              {footerLinks.clubs.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-white/10 pt-8 mt-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-primary-400" />
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Телефон</div>
                <a href="tel:+375297950068" className="text-white hover:text-primary-400 transition-colors">
                  +375 29 795 00 68
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary-400" />
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Email</div>
                <a href="mailto:shmyga_ivan@mail.ru" className="text-white hover:text-primary-400 transition-colors">
                  shmyga_ivan@mail.ru
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-primary-400" />
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Адрес</div>
                <p className="text-white text-sm">
                  224028, Республика Беларусь,<br />
                  г. Брест, ул. Ленинградская, 39-34
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} БОООПИ "Инвалид и среда". Все права защищены.
            </p>
            <p className="text-gray-500 text-xs">
              Создано с ❤️ для людей
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

