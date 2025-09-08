"use client"

import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ArrowRight } from "lucide-react"

const techIconMap: { [key: string]: string } = {
  "React": "/img/tools/react.png",
  "Tailwind CSS": "/img/tools/tailwindcss.png",
  "TypeScript": "/img/tools/js.png", // Using js.png for TypeScript as a placeholder
  "Python": "/img/tools/python.png", // Assuming a python.png exists or will be added
  "OpenCV": "/img/tools/opencv.png", // Assuming an opencv.png exists or will be added
  "TensorFlow": "/img/tools/tensorflow.png", // Assuming a tensorflow.png exists or will be added
  "Scikit-learn": "/img/tools/scikit-learn.png", // Assuming a scikit-learn.png exists or will be added
  "AWS Sagemaker": "/img/tools/aws.png", // Using aws.png for AWS Sagemaker as a placeholder
  "R": "/img/tools/r.png", // Assuming an r.png exists or will be added
  "SQL": "/img/tools/mysql.png", // Using mysql.png for SQL as a placeholder
  "Tableau": "/img/tools/tableau.png", // Assuming a tableau.png exists or will be added
  "PyTorch": "/img/tools/pytorch.png", // Assuming a pytorch.png exists or will be added
  "Google Cloud AI": "/img/tools/google-cloud.png", // Assuming a google-cloud.png exists or will be added
}

interface ProjectDetailModalProps {
  isOpen: boolean
  onClose: () => void
  item: {
    title: string
    summary: string
    url: string
    image: string
    techStack?: string[] // Added techStack property
  } | null
}

export function ProjectDetailModal({ isOpen, onClose, item }: ProjectDetailModalProps) {
  if (!item) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="relative w-full max-w-2xl rounded-lg bg-background p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="mb-4 text-3xl font-bold">{item.title}</h2>
            <div className="mb-4 aspect-video overflow-hidden rounded-lg">
              <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
            </div>
            <p className="mb-6 text-muted-foreground">{item.summary}</p>
            {item.techStack && item.techStack.length > 0 && (
              <div className="mb-6">
                <h3 className="mb-2 text-lg font-semibold">Technologies Used:</h3>
                <div className="flex flex-wrap gap-3">
                  {item.techStack.map((tech, index) => {
                    const iconSrc = techIconMap[tech];
                    return iconSrc ? (
                      <img
                        key={index}
                        src={iconSrc}
                        alt={tech}
                        className="h-8 w-8 object-contain"
                        title={tech}
                      />
                    ) : (
                      <span
                        key={index}
                        className="inline-flex items-center rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground"
                      >
                        {tech}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}