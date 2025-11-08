'use client'
import React, { useState, useEffect } from 'react'
import { Search, Filter, Trash2, Eye, Copy, ExternalLink, Coins, Image as ImageIcon, Calendar, Link as LinkIcon, X } from 'lucide-react'
import Image from 'next/image'

interface StoredToken {
  name: string
  ticker: string
  socialLinks: string
  imageUrl?: string
  tokens: Array<{
    name: string
    symbol: string
    image: string
    priceNative?: string
    [key: string]: any
  }>
  createdAt: string
  mintAddress?: string
  metadataUri?: string
}

const ViewMetaTokensPage = () => {
  const [storedTokens, setStoredTokens] = useState<StoredToken[]>([])
  const [filteredTokens, setFilteredTokens] = useState<StoredToken[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedToken, setSelectedToken] = useState<StoredToken | null>(null)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [copiedText, setCopiedText] = useState<string | null>(null)

  // Load tokens from localStorage
  useEffect(() => {
    loadStoredTokens()
  }, [])

  // Filter tokens based on search
  useEffect(() => {
    if (searchTerm) {
      const filtered = storedTokens.filter(token =>
        token.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        token.ticker.toLowerCase().includes(searchTerm.toLowerCase()) ||
        token.tokens.some(t => 
          t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          t.symbol.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
      setFilteredTokens(filtered)
    } else {
      setFilteredTokens(storedTokens)
    }
  }, [searchTerm, storedTokens])

  const loadStoredTokens = () => {
    try {
      const tokens = JSON.parse(localStorage.getItem('demataTokens') || '[]')
      // Sort by creation date, newest first
      const sortedTokens = tokens.sort((a: StoredToken, b: StoredToken) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      setStoredTokens(sortedTokens)
      setFilteredTokens(sortedTokens)
    } catch (error) {
      console.error('Error loading tokens from localStorage:', error)
      setStoredTokens([])
      setFilteredTokens([])
    }
  }

  const deleteToken = (tokenToDelete: StoredToken) => {
    if (confirm(`Are you sure you want to delete "${tokenToDelete.name}"? This action cannot be undone.`)) {
      try {
        const updatedTokens = storedTokens.filter(token => 
          token.createdAt !== tokenToDelete.createdAt
        )
        localStorage.setItem('demataTokens', JSON.stringify(updatedTokens))
        setStoredTokens(updatedTokens)
        setFilteredTokens(updatedTokens)
        
        // Close detail modal if viewing the deleted token
        if (selectedToken && selectedToken.createdAt === tokenToDelete.createdAt) {
          setShowDetailModal(false)
          setSelectedToken(null)
        }
      } catch (error) {
        console.error('Error deleting token:', error)
        alert('Failed to delete token')
      }
    }
  }

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopiedText(type)
    setTimeout(() => setCopiedText(null), 2000)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const openInNewTab = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const viewTokenDetails = (token: StoredToken) => {
    setSelectedToken(token)
    setShowDetailModal(true)
  }

  return (
    <main className="mt-[120px] px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-montserrat text-2xl font-bold mb-2">My Meta Tokens</h1>
        <p className="text-[#ACADAE] font-normal">
          View and manage your created Demata tokens stored locally
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-[#100D01] border border-[#191919] rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#ACADAE] w-4 h-4" />
            <input
              type="text"
              placeholder="Search tokens by name, ticker, or component..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#141415] border border-[#FFFFFF2E] rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none"
            />
          </div>
          
          <div className="flex items-center space-x-3">
            <span className="text-sm text-[#ACADAE]">
              {filteredTokens.length} token{filteredTokens.length !== 1 ? 's' : ''}
            </span>
            <button className="p-2 border border-[#FFFFFF2E] rounded-lg hover:bg-[#141415] transition-colors">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Tokens Grid */}
      {filteredTokens.length === 0 ? (
        <div className="text-center py-16 bg-[#100D01] border border-[#191919] rounded-xl">
          <Coins className="w-16 h-16 text-[#ACADAE] mx-auto mb-4" />
          <h3 className="font-semibold text-lg mb-2">No tokens found</h3>
          <p className="text-[#ACADAE] mb-6">
            {searchTerm ? 'No tokens match your search' : "You haven't created any meta tokens yet"}
          </p>
          {!searchTerm && (
            <button 
              onClick={() => window.location.href = '/create'} // Adjust path as needed
              className="bg-[#FFC800] text-black px-6 py-2 rounded-full font-medium hover:bg-[#FFD700] transition-colors"
            >
              Create Your First Token
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTokens.map((token, index) => (
            <div 
              key={token.createdAt} 
              className="bg-[#100D01] border border-[#191919] rounded-xl p-5 hover:border-[#FFC800] transition-all duration-300 hover:shadow-lg hover:shadow-[#FFC800]/10"
            >
              {/* Token Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {token.imageUrl ? (
                    <div className="relative w-12 h-12">
                      <Image 
                        src={token.imageUrl} 
                        alt={token.name}
                        fill
                        className="rounded-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 bg-[#141415] rounded-full flex items-center justify-center">
                      <ImageIcon className="w-6 h-6 text-[#ACADAE]" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold text-lg">{token.name}</h3>
                    <p className="text-[#FFC800] font-medium">{token.ticker}</p>
                  </div>
                </div>
                
                <div className="flex space-x-1">
                  <button 
                    onClick={() => viewTokenDetails(token)}
                    className="p-1.5 hover:bg-[#141415] rounded-lg transition-colors"
                    title="View Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => deleteToken(token)}
                    className="p-1.5 hover:bg-[#141415] rounded-lg text-red-500 transition-colors"
                    title="Delete Token"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Component Tokens */}
              <div className="mb-4">
                <p className="text-sm text-[#ACADAE] mb-2">Composition:</p>
                <div className="space-y-2">
                  {token.tokens.slice(0, 3).map((component, compIndex) => (
                    <div key={compIndex} className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <div className="relative w-6 h-6">
                          <Image 
                            src={component.image} 
                            alt={component.name}
                            fill
                            className="rounded-full object-cover"
                          />
                        </div>
                        <span className="font-medium">{component.symbol}</span>
                      </div>
               
                    </div>
                  ))}
                  {token.tokens.length > 3 && (
                    <p className="text-xs text-[#ACADAE] text-center">
                      +{token.tokens.length - 3} more tokens
                    </p>
                  )}
                </div>
              </div>

              {/* Metadata */}
              <div className="border-t border-[#191919] pt-3">
                <div className="flex items-center justify-between text-xs text-[#ACADAE]">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(token.createdAt)}</span>
                  </div>
                  <span>{token.tokens.length} components</span>
                </div>
                
                {token.metadataUri && (
                  <button
                    onClick={() => copyToClipboard(token.metadataUri!, 'metadata')}
                    className="w-full mt-2 flex items-center justify-center space-x-1 text-xs text-[#FFC800] hover:text-[#FFD700] transition-colors"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedText === 'metadata' ? 'Copied!' : 'Copy Metadata URI'}</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Token Detail Modal */}
      {showDetailModal && selectedToken && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#100D01] border border-[#191919] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="border-b border-[#191919] p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {selectedToken.imageUrl ? (
                    <div className="relative w-16 h-16">
                      <Image 
                        src={selectedToken.imageUrl} 
                        alt={selectedToken.name}
                        fill
                        className="rounded-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 bg-[#141415] rounded-full flex items-center justify-center">
                      <ImageIcon className="w-8 h-8 text-[#ACADAE]" />
                    </div>
                  )}
                  <div>
                    <h2 className="text-2xl font-bold">{selectedToken.name}</h2>
                    <p className="text-[#FFC800] text-lg font-medium">{selectedToken.ticker}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowDetailModal(false)}
                  className="p-2 hover:bg-[#141415] rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Social Links and Metadata */}
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                {selectedToken.socialLinks && (
                  <button
                    onClick={() => openInNewTab(selectedToken.socialLinks!)}
                    className="flex items-center space-x-1 text-[#FFC800] hover:text-[#FFD700] transition-colors"
                  >
                    <LinkIcon className="w-4 h-4" />
                    <span>Social Links</span>
                  </button>
                )}
                
                {selectedToken.mintAddress && (
                  <button
                    onClick={() => copyToClipboard(selectedToken.mintAddress!, 'mint')}
                    className="flex items-center space-x-1 text-[#ACADAE] hover:text-white transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{copiedText === 'mint' ? 'Copied!' : 'Mint Address'}</span>
                  </button>
                )}

                {selectedToken.metadataUri && (
                  <button
                    onClick={() => copyToClipboard(selectedToken.metadataUri!, 'metadata')}
                    className="flex items-center space-x-1 text-[#ACADAE] hover:text-white transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{copiedText === 'metadata' ? 'Copied!' : 'Metadata URI'}</span>
                  </button>
                )}

                <div className="flex items-center space-x-1 text-[#ACADAE]">
                  <Calendar className="w-4 h-4" />
                  <span>Created {formatDate(selectedToken.createdAt)}</span>
                </div>
              </div>
            </div>

            {/* Component Tokens */}
            <div className="p-6">
              <h3 className="font-semibold text-lg mb-4">Token Composition</h3>
              <div className="space-y-3">
                {selectedToken.tokens.map((component, index) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-between p-3 bg-[#141415] rounded-lg border border-[#191919]"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="relative w-10 h-10">
                        <Image 
                          src={component.image} 
                          alt={component.name}
                          fill
                          className="rounded-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold">{component.name}</h4>
                        <p className="text-sm text-[#ACADAE]">{component.symbol}</p>
                        {component.priceNative && (
                          <p className="text-xs text-[#FFC800]">
                            ${parseFloat(component.priceNative).toFixed(6)}
                          </p>
                        )}
                      </div>
                    </div>
                    
              
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="border-t border-[#191919] p-6">
              <div className="flex space-x-3">
                <button
                  onClick={() => deleteToken(selectedToken)}
                  className="flex-1 bg-red-500/20 text-red-500 py-2.5 rounded-lg font-medium hover:bg-red-500/30 transition-colors flex items-center justify-center space-x-2"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete Token</span>
                </button>
                
                {selectedToken.metadataUri && (
                  <button
                    onClick={() => openInNewTab(selectedToken.metadataUri!)}
                    className="flex-1 bg-[#FFC800] text-black py-2.5 rounded-lg font-medium hover:bg-[#FFD700] transition-colors flex items-center justify-center space-x-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>View Metadata</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default ViewMetaTokensPage