"use client"

import React, { useState, useEffect } from "react"

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [bookedDates, setBookedDates] = useState<string[]>([])

  // ТВІЇ ДАНІ
  const BOT_TOKEN = "8533081481:AAHvhhaVGg2QmOXoYunIoAOMSteHlPpmdkc"
  const CHAT_ID = "1654111435"
  const DB_URL = "https://sharm-autochan-default-rtdb.europe-west1.firebasedatabase.app/bookings.json"

  // Отримуємо зайняті дати (залишаємо для фонової статистики, але не для блокування)
  useEffect(() => {
    fetch(DB_URL)
      .then(res => res.json())
      .then(data => {
        if (data) {
          const dates = Object.values(data).map((b: any) => b.date)
          setBookedDates(dates)
        }
      })
      .catch(err => console.log("Помилка завантаження дат:", err))
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      date: formData.get("date"),
      plan: formData.get("plan"),
      location: formData.get("location"),
      timestamp: new Date().toISOString()
    }

    const message = `
🔔 НОВЕ БРОНЮВАННЯ!
👤 Ім'я: ${data.name}
📞 Телефон: ${data.phone}
📅 Дата: ${data.date}
💰 Тариф: ${data.plan}
📍 Місце: ${data.location}
    `

    try {
      // 1. Відправка в Telegram
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text: message }),
      })

      // 2. Відправка в Firebase
      await fetch(DB_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      setIsSubmitted(true)
    } catch (error) {
      alert("Сталася помилка. Спробуйте ще раз або зателефонуйте нам.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <section id="contact" className="py-20 bg-black text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Дякуємо! 👍</h2>
          <p className="text-xl">Ваша заявка прийнята. Ми зателефонуємо вам найближчим часом.</p>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-20 bg-black text-white">
      <div className="container mx-auto px-4 max-w-xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Забронювати чан</h2>
          <p className="text-gray-400">Заповніть форму, і ми зв'яжемося з вами</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <input name="name" placeholder="Ваше ім'я" required style={{ padding: "12px", borderRadius: "5px", border: "1px solid #444", backgroundColor: "#000", color: "#fff" }} />
          <input name="phone" type="tel" placeholder="Номер телефону" required style={{ padding: "12px", borderRadius: "5px", border: "1px solid #444", backgroundColor: "#000", color: "#fff" }} />
          
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <label style={{ fontSize: "14px", color: "#aaa" }}>Оберіть дату:</label>
            <input
              type="date"
              name="date"
              required
              style={{ width: "100%", padding: "12px", borderRadius: "5px", border: "1px solid #444", backgroundColor: "#000", color: "#fff" }}
            />
          </div>

          <select name="plan" style={{ padding: "12px", borderRadius: "5px", border: "1px solid #444", backgroundColor: "#000", color: "#fff" }}>
            <option value="1 день — 4000 грн">1 День — 4000 грн</option>
            <option value="2 дні — 7500 грн">2 Дні — 7500 грн</option>
          </select>
          <input name="location" placeholder="Місце доставки" required style={{ padding: "12px", borderRadius: "5px", border: "1px solid #444", backgroundColor: "#000", color: "#fff" }} />

          <button
            type="submit"
            disabled={isSubmitting}
            style={{ padding: "15px", backgroundColor: "#ca8a04", color: "#000", fontWeight: "bold", border: "none", borderRadius: "5px", cursor: "pointer", marginTop: "10px" }}
          >
            {isSubmitting ? "БРОНЮЄМО..." : "ЗАБРОНЮВАТИ ЧАН"}
          </button>
        </form>
      </div>
    </section>
  )
}