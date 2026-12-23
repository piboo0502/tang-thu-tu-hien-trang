#pragma once
#include "CoreMinimal.h"
#include "Subsystems/GameInstanceSubsystem.h"
#include "TanThuInvestigationSubsystem.generated.h"

USTRUCT(BlueprintType)
struct FArchiveCaseState
{
    GENERATED_BODY()
    UPROPERTY(BlueprintReadOnly) FName CurrentNode = FName(TEXT("intro"));
    UPROPERTY(BlueprintReadOnly) TArray<FName> Evidence;
    UPROPERTY(BlueprintReadOnly) bool bEnvelopeExamined = false;
    UPROPERTY(BlueprintReadOnly) bool bDeductionSolved = false;
    UPROPERTY(BlueprintReadOnly) int32 Insight = 0;
};

DECLARE_DYNAMIC_MULTICAST_DELEGATE(FArchiveCaseChanged);

UCLASS()
class TANTHU_API UTanThuInvestigationSubsystem : public UGameInstanceSubsystem
{
    GENERATED_BODY()
public:
    UPROPERTY(BlueprintAssignable) FArchiveCaseChanged OnCaseChanged;
    UFUNCTION(BlueprintPure) FArchiveCaseState GetCaseState() const { return State; }
    UFUNCTION(BlueprintCallable) void BeginCase();
    UFUNCTION(BlueprintCallable) bool Inspect(FName EvidenceId);
    UFUNCTION(BlueprintCallable) bool SubmitDeduction(FName First, FName Second);
    UFUNCTION(BlueprintCallable) void ResetCase();
private:
    UPROPERTY() FArchiveCaseState State;
};
