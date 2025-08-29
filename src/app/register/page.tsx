// src/app/register/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuthStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface Role {
  id: string
  title: string
  description: string
  code: string
  default: boolean
}

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    role_id: '',
    phone_number: '',
    country_code: '',
    password: ''
  })
  const [roles, setRoles] = useState<Role[]>([])
  const [loadingRoles, setLoadingRoles] = useState(true)
  const { register, isLoading, error, clearError } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    fetchRoles()
  }, [])

  const fetchRoles = async () => {
    try {
      const response = await fetch('http://139.59.165.92:3010/api/userservice/v1/roles/client-roles', {
        headers: {
          'accept': 'application/json',
          'x-api-key': 'eNEnlNl9PlKguULXqmPINPdISCYMezBfOpHqmrvecUXbJF8pjTKHpA7GyCdJs5ZXWfKi8IuYlFy2aSzN3VngoQ=='
        }
      })
      const data: Role[] = await response.json()
      setRoles(data)
      
      // Set default role if available
      const defaultRole = data.find(role => role.default)
      if (defaultRole) {
        setFormData(prev => ({ ...prev, role_id: defaultRole.id }))
      }
    } catch (error) {
      console.error('Failed to fetch roles:', error)
    } finally {
      setLoadingRoles(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    clearError()
    try {
      await register(formData)
      router.push('/dashboard')
    } catch (error) {
      // Error is handled by the store
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">Create your account</CardTitle>
          <CardDescription className="text-center">
            Fill in your details to create a new account
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                id="first_name"
                name="first_name"
                type="text"
                required
                placeholder="First Name"
                value={formData.first_name}
                onChange={handleChange}
                disabled={isLoading}
              />
              <Input
                id="last_name"
                name="last_name"
                type="text"
                required
                placeholder="Last Name"
                value={formData.last_name}
                onChange={handleChange}
                disabled={isLoading}
              />
            </div>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              disabled={isLoading}
            />
            <select
              id="role_id"
              name="role_id"
              required
              value={formData.role_id}
              onChange={handleChange}
              disabled={isLoading || loadingRoles}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">Select a role</option>
              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.title} - {role.description}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-3 gap-4">
              <Input
                id="country_code"
                name="country_code"
                type="text"
                required
                placeholder="Country Code"
                value={formData.country_code}
                onChange={handleChange}
                disabled={isLoading}
              />
              <Input
                id="phone_number"
                name="phone_number"
                type="tel"
                required
                placeholder="Phone Number"
                value={formData.phone_number}
                onChange={handleChange}
                disabled={isLoading}
                className="col-span-2"
              />
            </div>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              disabled={isLoading}
            />
            <Button
              type="submit"
              className="w-full bg-blue-600"
              disabled={isLoading}
            >
              {isLoading ? 'Creating account...' : 'Create account'}
            </Button>
          </form>
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">
                Sign in
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}