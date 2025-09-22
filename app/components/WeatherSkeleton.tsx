import React from 'react'

// components/WeatherSkeleton.tsx
export default function WeatherSkeleton() {
    return (
      <main className="px-3 max-w-7xl mx-auto flex flex-col gap-9 w-full pb-10 pt-4 animate-pulse">
        {/* today data */}
        <section className="space-y-4">
          <div className="space-y-2">
            <div className="flex gap-2 items-end">
              <div className="h-6 w-20 bg-gray-200 rounded" />
              <div className="h-5 w-24 bg-gray-200 rounded" />
              <div className="h-5 w-32 bg-gray-200 rounded" />
              <div className="h-5 w-36 bg-gray-200 rounded" />
            </div>
  
            <div className="flex gap-10 px-6 items-center">
              <div className="flex flex-col px-4 items-center gap-2">
                <div className="h-12 w-12 bg-gray-200 rounded-full" />
                <div className="h-4 w-24 bg-gray-200 rounded" />
                <div className="h-4 w-28 bg-gray-200 rounded" />
              </div>
  
              <div className="flex gap-8 overflow-x-auto w-full pr-3">
                {Array(6).fill(0).map((_, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2">
                    <div className="h-4 w-16 bg-gray-200 rounded" />
                    <div className="h-10 w-10 bg-gray-200 rounded-full" />
                    <div className="h-4 w-10 bg-gray-200 rounded" />
                  </div>
                ))}
              </div>
            </div>
          </div>
  
          <div className="flex gap-3">
            <div className="w-fit flex flex-col items-center gap-2 px-4">
              <div className="h-4 w-24 bg-gray-200 rounded" />
              <div className="h-10 w-10 bg-gray-200 rounded-full" />
            </div>
            <div className="bg-yellow-100 px-6 gap-4 flex justify-between w-full overflow-x-auto">
              {Array(4).fill(0).map((_, idx) => (
                <div key={idx} className="flex flex-col items-start gap-2 py-3">
                  <div className="h-3 w-20 bg-gray-200 rounded" />
                  <div className="h-3 w-24 bg-gray-200 rounded" />
                </div>
              ))}
            </div>
          </div>
        </section>
  
        <section className="flex w-full flex-col gap-5">
          <div className="h-6 w-40 bg-gray-200 rounded" />
          {Array(7).fill(0).map((_, idx) => (
            <div key={idx} className="flex items-center justify-between gap-4 p-4 border rounded">
              <div className="h-10 w-10 bg-gray-200 rounded-full" />
              <div className="flex-1 flex flex-col gap-2">
                <div className="h-4 w-32 bg-gray-200 rounded" />
                <div className="h-3 w-48 bg-gray-200 rounded" />
              </div>
              <div className="h-4 w-16 bg-gray-200 rounded" />
            </div>
          ))}
        </section>
      </main>
    )
  }
  