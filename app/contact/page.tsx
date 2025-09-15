"use client"

import React from 'react'
import { contacts } from '@/constants/contacts'
import { Mail, Phone, MapPin, User } from 'lucide-react'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const ContactPage = () => {
  const handleLocationClick = (location?: string) => {
    if (location) {
      // Open Google Maps with the location search
      window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`, '_blank')
    }
  }

  const companyLocation = {
    address: "Greenline Young Plants",
    coordinates: { lat: 12.9716, lng: 77.5946 }, // Default coordinates - update with actual
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d105840.52316382462!2d77.57296012144369!3d12.45170698123204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae8ba22e3419d7%3A0x510ea84f2d39b06f!2sKolagondanahalli%2C%20Karnataka!5e1!3m2!1sen!2sin!4v1757559700258!5m2!1sen!2sin"
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-12">
        {/* Header Section with Background Image */}
        <div className="relative h-64 mb-12 rounded-lg overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/backgrounds/bg.jpg')" }}
          ></div>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
            <div>
              <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
                Get in Touch
              </h1>
              <p className="text-xl text-white/90 max-w-2xl mx-auto drop-shadow-md">
                Connect with our team of experts. We're here to help you grow your business with quality young plants.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Card */}
        <div className="flex justify-center items-center flex-col gap-5 mb-12">
          {contacts.map((contact) => (
            <Card key={contact.id} className=" md:w-[600px]  hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
              <CardHeader className="bg-gradient-to-r from-green-600 to-green-700 text-white flex-shrink-0 p-8">
                <CardTitle className="text-3xl font-bold capitalize text-center">
                  {contact.name}
                </CardTitle>
                <CardDescription className="text-green-100 capitalize text-center text-lg mt-2">
                  {contact.designation}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8 flex-grow flex flex-col justify-between">
                <div className="flex flex-col gap-8">
                  {/* Photo Section */}
                  <div className="flex justify-center">
                    <div className="w-48 h-48 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden border-6 border-green-100 dark:border-green-900 shadow-lg">
                      {contact.photo ? (
                        <Image
                          src={contact.photo}
                          alt={contact.name}
                          width={192}
                          height={192}
                          className="object-cover w-full h-full"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <User className="w-16 h-16 text-gray-400 dark:text-gray-500" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-6">
                    {/* Phone */}
                    <div className="flex items-center gap-4 group">
                      <div className="p-3 bg-green-100 dark:bg-green-900 rounded-xl group-hover:bg-green-200 dark:group-hover:bg-green-800 transition-colors">
                        <Phone className="w-6 h-6 text-green-700 dark:text-green-300" />
                      </div>
                      <div>
                        <p className="text-base text-gray-500 dark:text-gray-400">Phone</p>
                        <a 
                          href={`tel:+91${contact.phoneNo}`}
                          className="text-xl text-gray-900 dark:text-white font-semibold hover:text-green-600 dark:hover:text-green-400 transition-colors"
                        >
                          +91 {contact.phoneNo}
                        </a>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-4 group">
                      <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-xl group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-colors">
                        <Mail className="w-6 h-6 text-blue-700 dark:text-blue-300" />
                      </div>
                      <div>
                        <p className="text-base text-gray-500 dark:text-gray-400">Email</p>
                        <a 
                          href={`mailto:${contact.mail}`}
                          className="text-lg text-gray-900 dark:text-white font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all"
                        >
                          {contact.mail}
                        </a>
                      </div>
                    </div>

                    {/* Location if available */}
                    {contact.location && (
                      <div className="flex items-center gap-4 group">
                        <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-xl group-hover:bg-purple-200 dark:group-hover:bg-purple-800 transition-colors">
                          <MapPin className="w-6 h-6 text-purple-700 dark:text-purple-300" />
                        </div>
                        <div className="flex-grow">
                          <p className="text-base text-gray-500 dark:text-gray-400">Location</p>
                          <Button
                            variant="link"
                            className="p-0 h-auto font-semibold text-lg text-gray-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 capitalize"
                            onClick={() => handleLocationClick(contact.location)}
                          >
                            {contact.location}
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex gap-4">
                  <Button 
                    className="flex-1 bg-green-600 hover:bg-green-700 py-4 text-lg font-semibold"
                    onClick={() => window.location.href = `tel:+91${contact.phoneNo}`}
                  >
                    <Phone className="w-5 h-5 mr-3" />
                    Call Now
                  </Button>
                  <Button 
                    variant="outline"
                    className="flex-1 py-4 text-lg font-semibold border-2 hover:bg-gray-50"
                    onClick={() => window.location.href = `mailto:${contact.mail}`}
                  >
                    <Mail className="w-5 h-5 mr-3" />
                    Send Email
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Company Location Section */}
        <div className="mt-16">
          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-green-600 to-green-700 text-white">
              <CardTitle className="text-2xl">Our Location</CardTitle>
              <CardDescription className="text-green-100">
                Visit our facility to see our young plants collection
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2">
                {/* Map Section */}
                <div className="h-96 md:h-auto">
                  <iframe
                    src={companyLocation.mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '400px' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Company Location"
                  />
                </div>

                {/* Address & Contact Info */}
                <div className="p-8 bg-gray-50 dark:bg-gray-900">
                  <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">
                    Head Office
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-green-600 dark:text-green-400 mt-1" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          Greenline Young Plants
                        </p>
                        <div className="">
                          <p className="text-gray-600 dark:text-gray-300 capitalize">
                        parna by green line Young plants
                        No.7 kolagondanahalli, kanakapura taluq, ramanagara bangalore south 562119
                        </p> 
                        </div>
                       
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-green-600 dark:text-green-400" />
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">General Inquiries</p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          +91 9944951013
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-green-600 dark:text-green-400" />
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Email Us</p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          info@greenlineyoungplants.in
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button 
                    className="mt-6 w-full bg-green-600 hover:bg-green-700"
                    onClick={() => handleLocationClick(companyLocation.address)}
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ContactPage