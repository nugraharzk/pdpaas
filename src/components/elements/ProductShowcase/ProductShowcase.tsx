'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'motion/react';
import ImageWithFallback from '../ImageWithFallback';

interface ProductShowcaseProps {
  products: {
    title: string;
    description: string;
    image: string;
    tag: string;
  }[];
}

const ProductShowcase = ({ products }: ProductShowcaseProps) => {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-8xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Kelola Manajemen yang Praktis, Aman!</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <Card className="overflow-hidden h-full">
                <div className="aspect-video bg-gray-200 overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <Badge className="w-fit mb-2 bg-blue-100 text-blue-700 hover:bg-blue-200">
                    {product.tag}
                  </Badge>
                  <CardTitle>{product.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{product.description}</CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors"
          >
            Lihat Semua Produk
          </motion.button>
        </div>
      </div>
    </section>
  );
}

export default ProductShowcase;
