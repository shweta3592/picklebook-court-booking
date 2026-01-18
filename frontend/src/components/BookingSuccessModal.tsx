import React from 'react'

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

interface BookingSuccessModalProps {
  isOpen: boolean
  onClose: () => void
  booking: BookingData | null
}

const BookingSuccessModal: React.FC<BookingSuccessModalProps> = ({ isOpen, onClose, booking }) => {
  if (!isOpen || !booking) return null

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':')
    const hour24 = parseInt(hours)
    const hour12 = hour24 > 12 ? hour24 - 12 : hour24 === 0 ? 12 : hour24
    const period = hour24 >= 12 ? 'PM' : 'AM'
    return `${hour12}:${minutes} ${period}`
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 max-w-lg w-full mx-4 animate-in zoom-in-95 duration-300">
        {/* Success Icon */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h2>
          <p className="text-white/70">Your pickleball court has been successfully reserved.</p>
        </div>

        {/* Booking Details */}
        <div className="bg-white/5 rounded-lg p-6 mb-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-white/60 font-medium mb-1">Booking ID</div>
              <div className="text-white font-mono">#{booking.id.toUpperCase()}</div>
            </div>
            <div>
              <div className="text-white/60 font-medium mb-1">Status</div>
              <div className="text-green-400 font-medium capitalize">{booking.status}</div>
            </div>
            <div>
              <div className="text-white/60 font-medium mb-1">Date</div>
              <div className="text-white">{formatDate(booking.date)}</div>
            </div>
            <div>
              <div className="text-white/60 font-medium mb-1">Time</div>
              <div className="text-white">{formatTime(booking.timeSlot)}</div>
            </div>
            <div>
              <div className="text-white/60 font-medium mb-1">Court</div>
              <div className="text-white">Court {booking.courtNumber}</div>
            </div>
            <div>
              <div className="text-white/60 font-medium mb-1">Duration</div>
              <div className="text-white">{booking.duration} minutes</div>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-4 pt-4">
            <div className="flex justify-between items-center">
              <span className="text-white/80 font-medium">Total Paid</span>
              <span className="text-2xl font-bold text-green-400">${booking.price}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={onClose}
            className="w-full bg-sky-500 hover:bg-sky-600 text-white font-medium py-3 px-6 rounded-lg transition-all hover:transform hover:-translate-y-1"
          >
            Continue Booking
          </button>
          <button
            onClick={() => {
              // In a real app, this would navigate to the user dashboard
              onClose()
            }}
            className="w-full bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-6 rounded-lg transition-all"
          >
            View My Bookings
          </button>
        </div>

        {/* Important Notes */}
        <div className="mt-6 p-4 bg-blue-500/20 border border-blue-400/30 rounded-lg">
          <div className="flex items-start space-x-3">
            <svg className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h4 className="text-blue-300 font-medium mb-1">Important Information</h4>
              <ul className="text-blue-200/80 text-sm space-y-1">
                <li>• Please arrive 10 minutes before your scheduled time</li>
                <li>• Bring your own paddles and balls</li>
                <li>• Cancellations must be made 24 hours in advance</li>
                <li>• Court access code will be sent via email</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default BookingSuccessModal