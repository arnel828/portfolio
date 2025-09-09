"use client"

import React, { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Loader } from "lucide-react"
import emailjs from "@emailjs/browser"
import { useToast } from "@/components/ui/use-toast"

interface ContactModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [project, setProject] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const { toast } = useToast()

  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setLoading(true)
  setSuccess(false)

  const serviceID = "service_11fn9lo" // Replace with your EmailJS service ID
  const ownerTemplateID = "template_jptyg4q" // Template for owner notification
  const userReplyTemplateID = "template_mco3hhi" // Template for auto-reply to user
  const publicKey = "0rPafAJ19sEYerRfS" // Replace with your EmailJS public key

  if (formRef.current) {
    try {
      // 1. Send email to owner (your inbox)
      await emailjs.send(
        serviceID,
        ownerTemplateID,
        {
          user_name: name,
          user_email: email,
          project_idea: project,
        },
        publicKey
      )

      // 2. Send auto-reply to the user (use same variables your template expects)
      await emailjs.send(
        serviceID,
        userReplyTemplateID,
        {
          user_name: name,
          user_email: email,
          project_idea: project,
          to_email: email, // must match your template variable
        },
        publicKey
      )

      setSuccess(true)
      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out! We'll get back to you soon.",
      })

      setTimeout(() => {
        setSuccess(false)
        onClose()
        setName("")
        setEmail("")
        setProject("")
      }, 2000)
    } catch (error) {
      console.error("EmailJS failed to send email:", error)
      toast({
        title: "Uh oh! Something went wrong.",
        description: "There was a problem sending your message. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }
}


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
            className="relative w-full max-w-md rounded-lg bg-background p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="mb-6 text-2xl font-bold text-center">Send Your Idea</h2>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium text-muted-foreground">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="user_name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium text-muted-foreground">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="user_email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label htmlFor="project" className="mb-1 block text-sm font-medium text-muted-foreground">
                  Project Idea
                </label>
                <textarea
                  id="project"
                  name="project_idea"
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  rows={4}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-lg font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                disabled={loading}
              >
                {loading ? (
                  <Loader className="h-5 w-5 animate-spin" />
                ) : success ? (
                  "Sent!"
                ) : (
                  "Send Idea"
                )}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}