import Link from 'next/link';
import { ArrowLeft, Star, Tag } from 'lucide-react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Sample data for the grid
const services = [
  {
    id: 1,
    title: 'Digital Identity Verification',
    description: 'Securely verify citizen identity using national ID databases.',
    category: 'Security',
    imageUrl: '/placeholder.svg', // Replace with actual image path
  },
  {
    id: 2,
    title: 'Public Grievance Portal',
    description: 'A centralized platform for citizens to report and track grievances.',
    category: 'Citizen Services',
    imageUrl: '/placeholder.svg',
  },
  {
    id: 3,
    title: 'Online Tax Filing System',
    description: 'Simplify tax filing for citizens and businesses with our intuitive platform.',
    category: 'Finance',
    imageUrl: '/placeholder.svg',
  },
  {
    id: 4,
    title: 'Healthcare Appointment Booking',
    description: 'Book appointments at public hospitals and clinics seamlessly.',
    category: 'Health',
    imageUrl: '/placeholder.svg',
  },
  {
    id: 5,
    title: 'Educational Scholarship Application',
    description: 'Apply for various government scholarships through a single portal.',
    category: 'Education',
    imageUrl: '/placeholder.svg',
  },
  {
    id: 6,
    title: 'Land Record Management',
    description: 'Access and manage land records digitally for transparency.',
    category: 'Property',
    imageUrl: '/placeholder.svg',
  },
];

export default function ProductGridTemplate() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/docs/templates"
            className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Templates
          </Link>
        </div>

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Government Services</h1>
          <p className="mt-2 text-lg text-gray-600">
            A directory of digital services available for citizens and businesses.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.id} className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
              <CardHeader className="p-0">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="h-48 w-full object-cover"
                />
              </CardHeader>
              <CardContent className="flex-1 p-6">
                <Badge variant="outline" className="mb-2">{service.category}</Badge>
                <CardTitle className="mb-2 text-lg font-semibold">{service.title}</CardTitle>
                <p className="text-sm text-gray-600">{service.description}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button className="w-full">View Details</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
