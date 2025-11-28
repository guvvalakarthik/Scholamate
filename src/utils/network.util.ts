/**
 * Network Utility Functions
 * Handles network status detection and offline queue management
 */

export interface QueuedRequest {
  id: string
  endpoint: string
  method: string
  body?: unknown
  timestamp: number
  retries: number
}

class NetworkManager {
  private isOnline: boolean = typeof navigator !== 'undefined' ? navigator.onLine : true
  private queue: QueuedRequest[] = []
  private maxRetries: number = 3
  private listeners: Set<(online: boolean) => void> = new Set()

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', this.handleOnline.bind(this))
      window.addEventListener('offline', this.handleOffline.bind(this))
      this.checkNetworkStatus()
    }
  }

  private checkNetworkStatus(): void {
    if (typeof navigator !== 'undefined') {
      this.isOnline = navigator.onLine
    }
  }

  private handleOnline(): void {
    this.isOnline = true
    this.notifyListeners(true)
    this.processQueue()
  }

  private handleOffline(): void {
    this.isOnline = false
    this.notifyListeners(false)
  }

  private notifyListeners(online: boolean): void {
    this.listeners.forEach((listener) => listener(online))
  }

  /**
   * Subscribe to network status changes
   */
  onStatusChange(callback: (online: boolean) => void): () => void {
    this.listeners.add(callback)
    return () => {
      this.listeners.delete(callback)
    }
  }

  /**
   * Check if network is online
   */
  getNetworkStatus(): boolean {
    return this.isOnline
  }

  /**
   * Queue a request for later execution when online
   */
  queueRequest(request: Omit<QueuedRequest, 'id' | 'timestamp' | 'retries'>): string {
    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const queuedRequest: QueuedRequest = {
      id,
      ...request,
      timestamp: Date.now(),
      retries: 0,
    }

    this.queue.push(queuedRequest)
    this.saveQueueToStorage()
    return id
  }

  /**
   * Process queued requests when network comes back
   */
  private async processQueue(): Promise<void> {
    if (!this.isOnline || this.queue.length === 0) return

    const requestsToProcess = [...this.queue]
    this.queue = []

    for (const request of requestsToProcess) {
      try {
        await this.executeQueuedRequest(request)
      } catch (error) {
        // If request fails, add it back to queue if retries left
        if (request.retries < this.maxRetries) {
          request.retries++
          this.queue.push(request)
        }
      }
    }

    this.saveQueueToStorage()
  }

  /**
   * Execute a queued request
   * This is handled by the API client
   */
  private async executeQueuedRequest(request: QueuedRequest): Promise<void> {
    // Request execution is handled by ApiClient.processOfflineQueue()
    // This method is kept for future extensibility
  }

  /**
   * Remove request from queue
   */
  removeFromQueue(id: string): void {
    this.queue = this.queue.filter((req) => req.id !== id)
    this.saveQueueToStorage()
  }

  /**
   * Get all queued requests
   */
  getQueuedRequests(): QueuedRequest[] {
    return [...this.queue]
  }

  /**
   * Save queue to localStorage
   */
  private saveQueueToStorage(): void {
    if (typeof window === 'undefined') return
    try {
      localStorage.setItem('offline_queue', JSON.stringify(this.queue))
    } catch (error) {
      console.error('Failed to save offline queue:', error)
    }
  }

  /**
   * Load queue from localStorage
   */
  loadQueueFromStorage(): void {
    if (typeof window === 'undefined') return
    try {
      const stored = localStorage.getItem('offline_queue')
      if (stored) {
        this.queue = JSON.parse(stored)
      }
    } catch (error) {
      console.error('Failed to load offline queue:', error)
    }
  }

  /**
   * Clear all queued requests
   */
  clearQueue(): void {
    this.queue = []
    this.saveQueueToStorage()
  }
}

export const networkManager = new NetworkManager()

// Load queue on initialization
if (typeof window !== 'undefined') {
  networkManager.loadQueueFromStorage()
}

