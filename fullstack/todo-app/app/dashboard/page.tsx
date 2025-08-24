'use client'

import { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckSquare, Plus, Trash2, LogOut, User, Calendar, Target, Zap, Clock, TrendingUp } from 'lucide-react'
import { format } from 'date-fns'

interface Todo {
  id: string
  title: string
  description?: string
  completed: boolean
  createdAt: string
  updatedAt: string
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTodo, setNewTodo] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
    } else if (status === 'authenticated') {
      fetchTodos()
    }
  }, [status, router])

  const fetchTodos = async () => {
    try {
      const response = await fetch('/api/todos')
      if (response.ok) {
        const data = await response.json()
        setTodos(data)
      }
    } catch (error) {
      console.error('Error fetching todos:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const createTodo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTodo.trim()) return

    setIsCreating(true)
    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: newTodo.trim() }),
      })

      if (response.ok) {
        const todo = await response.json()
        setTodos([todo, ...todos])
        setNewTodo('')
      }
    } catch (error) {
      console.error('Error creating todo:', error)
    } finally {
      setIsCreating(false)
    }
  }

  const toggleTodo = async (id: string, completed: boolean) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ completed }),
      })

      if (response.ok) {
        const updatedTodo = await response.json()
        setTodos(todos.map(todo => 
          todo.id === id ? updatedTodo : todo
        ))
      }
    } catch (error) {
      console.error('Error updating todo:', error)
    }
  }

  const deleteTodo = async (id: string) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setTodos(todos.filter(todo => todo.id !== id))
      }
    } catch (error) {
      console.error('Error deleting todo:', error)
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-600 border-t-blue-600"></div>
          <div className="absolute inset-0 bg-blue-600/20 rounded-full blur-xl animate-pulse"></div>
        </div>
        <p className="mt-6 text-gray-400 text-lg font-medium">Loading your tasks...</p>
      </div>
    )
  }

  const completedTodos = todos.filter(todo => todo.completed)
  const pendingTodos = todos.filter(todo => !todo.completed)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10">
        <div className="flex items-center gap-4 mb-6 lg:mb-0">
          <div className="relative group">
            <div className="absolute inset-0 bg-blue-600/20 rounded-2xl blur-xl group-hover:bg-blue-500/30 transition-all duration-300"></div>
            <div className="relative bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-4 shadow-xl group-hover:shadow-2xl group-hover:scale-105 transition-all duration-300">
              <CheckSquare className="h-10 w-10 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-4xl font-black text-white mb-1 tracking-tight">My Todos</h1>
            <p className="text-gray-400 text-lg font-medium">Welcome back, <span className="text-blue-400 font-semibold">{session?.user?.name || session?.user?.email}</span></p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="group bg-slate-800/60 hover:bg-slate-700/60 rounded-xl px-4 py-3 border border-slate-600/50 hover:border-slate-500 transition-all duration-300 backdrop-blur-sm">
            <div className="flex items-center gap-3 text-sm">
              <div className="p-1.5 bg-blue-600/20 rounded-lg group-hover:bg-blue-600/30 transition-colors">
                <User className="h-4 w-4 text-blue-400" />
              </div>
              <span className="text-gray-300 font-medium">{session?.user?.email}</span>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => signOut({ callbackUrl: '/' })}
            className="border-slate-600 text-gray-300 hover:bg-red-600/10 hover:border-red-500 hover:text-red-400 transition-all duration-300 font-semibold px-6 py-3"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <Card className="group bg-slate-800/60 border-slate-600/50 hover:bg-slate-700/60 hover:border-blue-500/50 transition-all duration-300 cursor-pointer hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-blue-400 text-xl font-bold tracking-wide">Total Tasks</CardTitle>
              <div className="p-3 bg-blue-600/20 rounded-xl group-hover:bg-blue-600/30 group-hover:scale-110 transition-all duration-300">
                <Target className="h-6 w-6 text-blue-400" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-white mb-2 group-hover:text-blue-100 transition-colors">{todos.length}</div>
            <p className="text-sm text-gray-400 font-medium">Total objectives</p>
          </CardContent>
        </Card>
        
        <Card className="group bg-slate-800/60 border-slate-600/50 hover:bg-slate-700/60 hover:border-green-500/50 transition-all duration-300 cursor-pointer hover:shadow-xl hover:shadow-green-500/10 hover:-translate-y-1">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-green-400 text-xl font-bold tracking-wide">Completed</CardTitle>
              <div className="p-3 bg-green-600/20 rounded-xl group-hover:bg-green-600/30 group-hover:scale-110 transition-all duration-300">
                <Zap className="h-6 w-6 text-green-400" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-white mb-2 group-hover:text-green-100 transition-colors">{completedTodos.length}</div>
            <p className="text-sm text-gray-400 font-medium">{todos.length > 0 ? Math.round((completedTodos.length / todos.length) * 100) : 0}% success rate</p>
          </CardContent>
        </Card>
        
        <Card className="group bg-slate-800/60 border-slate-600/50 hover:bg-slate-700/60 hover:border-orange-500/50 transition-all duration-300 cursor-pointer hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-1">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-orange-400 text-xl font-bold tracking-wide">Pending</CardTitle>
              <div className="p-3 bg-orange-600/20 rounded-xl group-hover:bg-orange-600/30 group-hover:scale-110 transition-all duration-300">
                <Clock className="h-6 w-6 text-orange-400" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-white mb-2 group-hover:text-orange-100 transition-colors">{pendingTodos.length}</div>
            <p className="text-sm text-gray-400 font-medium">Awaiting completion</p>
          </CardContent>
        </Card>
      </div>

      {/* Add Todo Form */}
      <Card className="group bg-slate-800/60 border-slate-600/50 hover:border-blue-500/50 transition-all duration-300 mb-10 hover:shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/20 rounded-lg group-hover:bg-blue-600/30 transition-colors">
              <Plus className="h-6 w-6 text-blue-400" />
            </div>
            <CardTitle className="text-blue-400 text-2xl font-bold tracking-wide">Add New Task</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={createTodo} className="flex gap-4">
            <Input
              type="text"
              placeholder="What needs to be accomplished today?"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              className="flex-1 h-14 text-lg font-medium bg-slate-900/50 border-slate-600 focus:border-blue-500 focus:ring-blue-500/20 placeholder:text-gray-500"
            />
            <Button
              type="submit"
              disabled={isCreating || !newTodo.trim()}
              className="h-14 px-8 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isCreating ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  Adding...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Add Task
                </div>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Todo List */}
      <div className="space-y-4">
        {todos.length === 0 ? (
          <Card className="bg-slate-800/60 border-slate-600/50 hover:border-slate-500 transition-all duration-300">
            <CardContent className="py-16 text-center">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-blue-600/10 rounded-full blur-2xl"></div>
                <div className="relative bg-slate-700/50 rounded-full p-6 w-fit mx-auto">
                  <CheckSquare className="h-20 w-20 text-gray-400" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-300 mb-3">No tasks yet</h3>
              <p className="text-gray-500 text-lg font-medium">Create your first task to get started!</p>
            </CardContent>
          </Card>
        ) : (
          todos.map((todo, index) => (
            <Card key={todo.id} className={`group bg-slate-800/60 border-slate-600/50 hover:bg-slate-700/60 hover:border-slate-500 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${
              todo.completed ? 'opacity-75 hover:opacity-90' : ''
            }`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-5 flex-1">
                    <div className="relative">
                      <Checkbox
                        checked={todo.completed}
                        onCheckedChange={(checked) => toggleTodo(todo.id, checked as boolean)}
                        className="h-6 w-6 border-2 border-slate-500 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600 hover:border-blue-400 transition-colors"
                      />
                      {todo.completed && (
                        <div className="absolute inset-0 bg-green-400/20 rounded blur-sm animate-pulse"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-lg font-bold tracking-wide transition-all ${
                        todo.completed 
                          ? 'line-through text-gray-500' 
                          : 'text-white group-hover:text-blue-100'
                      }`}>
                        {todo.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center gap-2 text-sm text-gray-400 font-medium">
                          <div className="p-1 bg-blue-600/20 rounded">
                            <Calendar className="h-3 w-3 text-blue-400" />
                          </div>
                          <span>Created {format(new Date(todo.createdAt), 'MMM d, yyyy')}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <div className={`w-2 h-2 rounded-full ${
                            todo.completed ? 'bg-green-400' : 'bg-orange-400 animate-pulse'
                          }`}></div>
                          <span className={`font-semibold ${
                            todo.completed ? 'text-green-400' : 'text-orange-400'
                          }`}>
                            {todo.completed ? 'Completed' : 'In Progress'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteTodo(todo.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-600/20 border border-transparent hover:border-red-500/50 transition-all duration-300 p-3 hover:scale-110"
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}