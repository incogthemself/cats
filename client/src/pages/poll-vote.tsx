import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { AuthModal } from "@/components/auth-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Award, CheckCircle2 } from "lucide-react";
import { PollWithOptions } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function PollVote() {
  const [, params] = useRoute("/poll/:id");
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const pollId = params?.id;

  const { data: poll, isLoading } = useQuery<PollWithOptions>({
    queryKey: ["/api/polls", pollId],
    queryFn: async () => {
      const res = await fetch(`/api/polls/${pollId}`);
      if (!res.ok) throw new Error("Failed to fetch poll");
      return res.json();
    },
    enabled: !!pollId,
  });

  const voteMutation = useMutation({
    mutationFn: async (optionId: string) => {
      const res = await apiRequest("POST", "/api/votes", {
        pollId,
        optionId,
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/polls", pollId] });
      toast({
        title: "Vote cast!",
        description: "Your vote has been recorded successfully",
      });
      setLocation(`/poll/${pollId}/results`);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (poll && !user) {
      setShowAuthModal(true);
    }
  }, [poll, user]);

  const handleVote = () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    if (!selectedOptionId) {
      toast({
        title: "Select an option",
        description: "Please select an option before voting",
        variant: "destructive",
      });
      return;
    }

    voteMutation.mutate(selectedOptionId);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!poll) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <h1 className="text-2xl font-bold mb-2">Poll not found</h1>
        <p className="text-muted-foreground">This poll does not exist or has been removed</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <AuthModal
        open={showAuthModal}
        onOpenChange={setShowAuthModal}
        onSuccess={() => {
          toast({
            title: "Account created!",
            description: "You can now cast your vote",
          });
        }}
      />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Award className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4" data-testid="text-poll-title">
            {poll.title}
          </h1>
          {poll.description && (
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-poll-description">
              {poll.description}
            </p>
          )}
        </div>

        <div className="space-y-4 mb-8">
          {poll.options.map((option) => (
            <Card
              key={option.id}
              className={`cursor-pointer transition-all border-2 hover-elevate ${
                selectedOptionId === option.id
                  ? "border-primary bg-primary/5"
                  : "border-border"
              }`}
              onClick={() => setSelectedOptionId(option.id)}
              data-testid={`option-${option.id}`}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  {option.imageUrl && (
                    <div className="flex-shrink-0 w-32 h-24 rounded-lg overflow-hidden bg-muted">
                      <img
                        src={option.imageUrl}
                        alt={option.text}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 flex items-center justify-between">
                    <h3 className="text-lg font-semibold" data-testid={`text-option-${option.id}`}>
                      {option.text}
                    </h3>
                    {selectedOptionId === option.id && (
                      <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="sticky bottom-6">
          <Button
            onClick={handleVote}
            disabled={!selectedOptionId || voteMutation.isPending}
            className="w-full h-14 text-lg font-medium shadow-lg"
            size="lg"
            data-testid="button-submit-vote"
          >
            {voteMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Submitting Vote...
              </>
            ) : (
              "Submit Vote"
            )}
          </Button>
        </div>
      </main>
    </div>
  );
}
