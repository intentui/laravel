<?php

if (! function_exists('toast')) {
    function toast($message, $type = 'success'): void
    {
        inertia()->flash([
            'toast' => [
                'type' => $type,
                'message' => $message,
            ],
        ]);
    }
}
