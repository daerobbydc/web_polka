<?php

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class LogVisitor implements ShouldQueue
{
    use Queueable;

    protected array $data;

    /**
     * Create a new job instance.
     */
    public function __construct(array $data)
    {
        $this->data = $data;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        try {
            \App\Models\Visitor::create($this->data);
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Async Visitor tracking error: ' . $e->getMessage());
        }
    }
}
