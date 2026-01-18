import React, { useState, useEffect } from 'react'
import { useAuth } from '../AuthContext'

interface TimeSlot {
  id: string
  time: string
  available: boolean
  price: number
  courtNumber: number
}

interface BookingData {
  id: string
  userId: string
  userName: string
  date: string
  timeSlot: string
  courtNumber: number
  duration: number
  price: number
  status: 'confirmed' | 'pending' | 'cancelled'
  createdAt: string
}

interface BookingCalendarProps {
  onBookingComplete?: (booking: BookingData) => void
  onSignInClick?: () => void
}

const BookingCalendar: React.FC<BookingCalendarProps> = ({ onBookingComplete, onSignInClick }) => {
  const { user } = useAuth()
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('')
  const [selectedCourt, setSelectedCourt] = useState<number>(1)
  const [duration, setDuration] = useState<number>(60)
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([])
  const [existingBookings, setExistingBookings] = useState<BookingData[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [bookingStep, setBookingStep] = useState<'date' | 'time' | 'details' | 'confirm'>('date')

  // Generate time slots for a day (6 AM to 10 PM)
  const generateTimeSlots = (date: string, courtNumber: number): TimeSlot[] => {
    const slots: TimeSlot[] = []
    const startHour = 6 // 6 AM
    const endHour = 22 // 10 PM
    
    for (let hour = startHour; hour < endHour; hour++) {
      for (let minutes of [0, 30]) {
        const time = `${hour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`
        const slotId = `${date}-${time}-court-${courtNumber}`
        
        // Check if slot is booked
        const isBooked = existingBookings.some(booking => 
          booking.date === date && 
          booking.timeSlot === time && 
          booking.courtNumber === courtNumber &&
          booking.status !== 'cancelled'
        )
        
        // Peak hours pricing (5 PM - 9 PM)
        const isPeakHour = hour >= 17 && hour < 21
        const basePrice = isPeakHour ? 35 : 25
        
        slots.push({
          id: slotId,
          time: time,
          available: !isBooked,
          price: basePrice,
          courtNumber: courtNumber
        })
      }
    }
    
    return slots
  }

  // Get available dates (next 30 days)
  const getAvailableDates = () => {
    const dates = []
    const today = new Date()
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      dates.push({
        value: date.toISOString().split('T')[0],
        label: date.toLocaleDateString('en-US', { 
          weekday: 'short', 
          month: 'short', 
          day: 'numeric' 
        }),
        isToday: i === 0
      })
    }
    
    return dates
  }

  // Load existing bookings (mock data for now)
  useEffect(() => {
    // In a real app, this would fetch from your backend/Firebase
    const mockBookings: BookingData[] = [
      {
        id: '1',
        userId: 'user1',
        userName: 'John Doe',
        date: new Date().toISOString().split('T')[0],
        timeSlot: '18:00',
        courtNumber: 1,
        duration: 60,
        price: 35,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      }
    ]
    setExistingBookings(mockBookings)
  }, [])

  // Update available slots when date or court changes
  useEffect(() => {
    if (selectedDate && selectedCourt) {
      const slots = generateTimeSlots(selectedDate, selectedCourt)
      setAvailableSlots(slots)
    }
  }, [selectedDate, selectedCourt, existingBookings])

  const handleDateSelect = (date: string) => {
    setSelectedDate(date)
    setBookingStep('time')
  }

  const handleTimeSlotSelect = (timeSlot: string) => {
    setSelectedTimeSlot(timeSlot)
    setBookingStep('details')
  }

  const calculateTotalPrice = () => {
    const selectedSlot = availableSlots.find(slot => slot.time === selectedTimeSlot)
    if (!selectedSlot) return 0
    
    const slots = duration / 30 // Number of 30-minute slots
    return selectedSlot.price * slots
  }

  const handleBookingConfirm = async () => {
    if (!user || !selectedDate || !selectedTimeSlot) return
    
    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const newBooking: BookingData = {
        id: Math.random().toString(36).substr(2, 9),
        userId: user.uid,
        userName: user.displayName || 'Anonymous User',
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        courtNumber: selectedCourt,
        duration: duration,
        price: calculateTotalPrice(),
        status: 'confirmed',
        createdAt: new Date().toISOString()
      }
      
      setExistingBookings(prev => [...prev, newBooking])
      
      if (onBookingComplete) {
        onBookingComplete(newBooking)
      }
      
      // Reset form
      setSelectedDate('')
      setSelectedTimeSlot('')
      setBookingStep('date')
      
    } catch (error) {
      console.error('Booking failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const availableDates = getAvailableDates()
  
  if (!user) {
    return (
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-12 text-center">
        <div className="text-white/60 mb-6">
          <svg className="w-20 h-20 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0V6a2 2 0 012-2h4a2 2 0 012 2v1M8 7h8m-9 4v10a1 1 0 001 1h8a1 1 0 001-1V11a1 1 0 00-1-1H7a1 1 0 00-1 1z" />
          </svg>
        </div>
        <h3 className="text-2xl font-semibold text-white mb-4">Ready to Book Your Court?</h3>
        <p className="text-white/70 mb-8 max-w-md mx-auto">
          Sign in with your Google account to access our professional booking system with real-time availability and instant confirmations.
        </p>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm text-white/60 mb-6">
            <div className="flex items-center">
              <svg className="w-4 h-4 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Real-time availability
            </div>
            <div className="flex items-center">
              <svg className="w-4 h-4 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Dynamic pricing
            </div>
            <div className="flex items-center">
              <svg className="w-4 h-4 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              4 premium courts
            </div>
            <div className="flex items-center">
              <svg className="w-4 h-4 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Instant confirmation
            </div>
          </div>
          <button 
            onClick={onSignInClick || (() => window.scrollTo({ top: 0, behavior: 'smooth' }))}
            className="bg-sky-500 hover:bg-sky-600 text-white font-medium py-3 px-8 rounded-lg transition-all hover:transform hover:-translate-y-1"
          >
            Sign In to Book Courts →
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Progress Steps */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        {['date', 'time', 'details', 'confirm'].map((step, index) => (
          <div key={step} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              bookingStep === step ? 'bg-sky-500 text-white' : 
              ['date', 'time', 'details', 'confirm'].indexOf(bookingStep) > index ? 'bg-green-500 text-white' : 
              'bg-white/20 text-white/60'
            }`}>
              {['date', 'time', 'details', 'confirm'].indexOf(bookingStep) > index ? '✓' : index + 1}
            </div>
            {index < 3 && (
              <div className={`w-12 h-0.5 ${
                ['date', 'time', 'details', 'confirm'].indexOf(bookingStep) > index ? 'bg-green-500' : 'bg-white/20'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Date Selection */}
      {bookingStep === 'date' && (
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Select Date</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {availableDates.map((date) => (
              <button
                key={date.value}
                onClick={() => handleDateSelect(date.value)}
                className={`p-3 rounded-lg text-sm font-medium transition-all hover:scale-105 ${
                  date.isToday 
                    ? 'bg-sky-500/30 border border-sky-400/50 text-white' 
                    : 'bg-white/10 hover:bg-white/20 border border-white/20 text-white/90'
                }`}
              >
                {date.label}
                {date.isToday && <span className="block text-xs text-sky-300">Today</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Time Selection */}
      {bookingStep === 'time' && selectedDate && (
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white">Select Time</h3>
            <button 
              onClick={() => setBookingStep('date')}
              className="text-sky-400 hover:text-sky-300 text-sm"
            >
              ← Change Date
            </button>
          </div>
          <p className="text-white/70 mb-4">
            {new Date(selectedDate).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })} - Court {selectedCourt}
          </p>
          
          {/* Court Selection */}
          <div className="mb-6">
            <label className="block text-white/80 text-sm font-medium mb-2">Select Court</label>
            <div className="flex space-x-2">
              {[1, 2, 3, 4].map(courtNum => (
                <button
                  key={courtNum}
                  onClick={() => setSelectedCourt(courtNum)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedCourt === courtNum
                      ? 'bg-sky-500 text-white'
                      : 'bg-white/10 hover:bg-white/20 text-white/80'
                  }`}
                >
                  Court {courtNum}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {availableSlots.map((slot) => (
              <button
                key={slot.id}
                onClick={() => slot.available ? handleTimeSlotSelect(slot.time) : null}
                disabled={!slot.available}
                className={`p-3 rounded-lg text-sm font-medium transition-all ${
                  slot.available
                    ? 'bg-white/10 hover:bg-white/20 border border-white/20 text-white hover:scale-105'
                    : 'bg-red-500/20 border border-red-400/30 text-red-300 cursor-not-allowed'
                }`}
              >
                <div>{slot.time}</div>
                <div className="text-xs opacity-80">${slot.price}/30min</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Booking Details */}
      {bookingStep === 'details' && selectedTimeSlot && (
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white">Booking Details</h3>
            <button 
              onClick={() => setBookingStep('time')}
              className="text-sky-400 hover:text-sky-300 text-sm"
            >
              ← Change Time
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/5 rounded-lg p-4">
                <div className="text-white/60 text-sm">Date</div>
                <div className="text-white font-medium">
                  {new Date(selectedDate).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <div className="text-white/60 text-sm">Time & Court</div>
                <div className="text-white font-medium">{selectedTimeSlot} - Court {selectedCourt}</div>
              </div>
            </div>
            
            <div className="bg-white/5 rounded-lg p-4">
              <label className="block text-white/80 text-sm font-medium mb-2">Duration</label>
              <div className="flex space-x-2">
                {[30, 60, 90, 120].map(mins => (
                  <button
                    key={mins}
                    onClick={() => setDuration(mins)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      duration === mins
                        ? 'bg-sky-500 text-white'
                        : 'bg-white/10 hover:bg-white/20 text-white/80'
                    }`}
                  >
                    {mins} min
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white/5 rounded-lg p-4">
              <div className="flex justify-between items-center text-lg font-semibold text-white">
                <span>Total Price:</span>
                <span className="text-sky-400">${calculateTotalPrice()}</span>
              </div>
            </div>

            <button
              onClick={() => setBookingStep('confirm')}
              className="w-full bg-sky-500 hover:bg-sky-600 text-white font-medium py-3 px-6 rounded-lg transition-all hover:transform hover:-translate-y-1"
            >
              Review Booking
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Confirmation */}
      {bookingStep === 'confirm' && (
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Confirm Booking</h3>
          
          <div className="bg-white/5 rounded-lg p-6 mb-6">
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-white/60 text-sm">Player</div>
                <div className="text-white font-medium">{user.displayName}</div>
              </div>
              <div>
                <div className="text-white/60 text-sm">Email</div>
                <div className="text-white font-medium">{user.email}</div>
              </div>
              <div>
                <div className="text-white/60 text-sm">Date & Time</div>
                <div className="text-white font-medium">
                  {new Date(selectedDate).toLocaleDateString()} at {selectedTimeSlot}
                </div>
              </div>
              <div>
                <div className="text-white/60 text-sm">Court & Duration</div>
                <div className="text-white font-medium">Court {selectedCourt} - {duration} minutes</div>
              </div>
            </div>
            
            <div className="border-t border-white/20 pt-4">
              <div className="flex justify-between items-center text-xl font-bold text-white">
                <span>Total Amount:</span>
                <span className="text-sky-400">${calculateTotalPrice()}</span>
              </div>
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              onClick={() => setBookingStep('details')}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-6 rounded-lg transition-all"
            >
              Back to Details
            </button>
            <button
              onClick={handleBookingConfirm}
              disabled={isLoading}
              className="flex-1 bg-green-500 hover:bg-green-600 disabled:bg-green-500/50 text-white font-medium py-3 px-6 rounded-lg transition-all hover:transform hover:-translate-y-1 disabled:transform-none"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </div>
              ) : (
                'Confirm Booking'
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default BookingCalendar