import { useRoute, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Loader2, Share2, ArrowLeft, Trophy, Users } from "lucide-react";
import { PollWithResults } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function PollResults() {
  const [, params] = useRoute("/poll/:id/results");
  const { toast } = useToast();
  const pollId = params?.id;

  const { data: poll, isLoading } = useQuery<PollWithResults>({
    queryKey: ["/api/polls", pollId, "results"],
    queryFn: async () => {
      const res = await fetch(`/api/polls/${pollId}/results`);
      if (!res.ok) throw new Error("Failed to fetch poll results");
      return res.json();
    },
    enabled: !!pollId,
  });

  const handleShare = () => {
    const url = `${window.location.origin}/poll/${pollId}`;
    navigator.clipboard.writeText(url);
    toast({
      title: "Link copied!",
      description: "Poll link copied to clipboard",
    });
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

  const sortedResults = [...poll.optionResults].sort((a, b) => b.voteCount - a.voteCount);
  const winner = sortedResults[0];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/">
            <Button variant="ghost" data-testid="button-back">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4" data-testid="text-poll-title">
            {poll.title}
          </h1>
          {poll.description && (
            <p className="text-lg text-muted-foreground mb-6">
              {poll.description}
            </p>
          )}
          <div className="flex items-center justify-center gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span className="font-medium" data-testid="text-total-votes">
                {poll.totalVotes} {poll.totalVotes === 1 ? "vote" : "votes"}
              </span>
            </div>
          </div>
        </div>

        {poll.totalVotes > 0 && winner && (
          <Card className="mb-8 border-primary/50 bg-primary/5">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <Trophy className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold">Leading</h2>
              </div>
              <div className="flex items-start gap-4">
                {winner.option.imageUrl && (
                  <div className="flex-shrink-0 w-24 h-20 rounded-lg overflow-hidden bg-muted">
                    <img
                      src={winner.option.imageUrl}
                      alt={winner.option.text}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-1" data-testid="text-winner-name">
                    {winner.option.text}
                  </h3>
                  <p className="text-lg text-muted-foreground">
                    {winner.voteCount} {winner.voteCount === 1 ? "vote" : "votes"} ({winner.percentage}%)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4 mb-8">
          <h2 className="text-2xl font-bold mb-4">All Results</h2>
          {sortedResults.map((result, index) => (
            <Card key={result.option.id} data-testid={`result-${result.option.id}`}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  {result.option.imageUrl && (
                    <div className="flex-shrink-0 w-24 h-20 rounded-lg overflow-hidden bg-muted">
                      <img
                        src={result.option.imageUrl}
                        alt={result.option.text}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-semibold" data-testid={`text-result-name-${result.option.id}`}>
                        {result.option.text}
                      </h3>
                      <span className="text-sm font-medium text-muted-foreground">
                        #{index + 1}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress value={result.percentage} className="flex-1" />
                      <span className="text-lg font-bold min-w-[4rem] text-right" data-testid={`text-result-percentage-${result.option.id}`}>
                        {result.percentage}%
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2" data-testid={`text-result-votes-${result.option.id}`}>
                      {result.voteCount} {result.voteCount === 1 ? "vote" : "votes"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex gap-4">
          <Link href={`/poll/${pollId}`} className="flex-1">
            <Button variant="outline" className="w-full h-12" data-testid="button-vote-again">
              Vote on This Poll
            </Button>
          </Link>
          <Button onClick={handleShare} className="flex-1 h-12" data-testid="button-share">
            <Share2 className="w-4 h-4 mr-2" />
            Share Poll
          </Button>
        </div>
      </main>
    </div>
  );
}
