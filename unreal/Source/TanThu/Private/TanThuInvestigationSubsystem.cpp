#include "TanThuInvestigationSubsystem.h"

namespace
{
    const FName Intro(TEXT("intro"));
    const FName Investigation(TEXT("investigation"));
    const FName Hearing(TEXT("hearing"));
    const FName Folio(TEXT("register_folio"));
    const FName Receipt(TEXT("receipt"));
    const FName Stamp(TEXT("hidden_stamp"));
}

void UTanThuInvestigationSubsystem::BeginCase()
{
    if (State.CurrentNode != Intro) return;
    State.CurrentNode = Investigation;
    OnCaseChanged.Broadcast();
}

bool UTanThuInvestigationSubsystem::Inspect(FName EvidenceId)
{
    if (State.CurrentNode != Investigation) return false;
    if (EvidenceId != Folio && EvidenceId != Receipt && EvidenceId != Stamp) return false;
    if (EvidenceId == Stamp && !State.bEnvelopeExamined)
    {
        State.bEnvelopeExamined = true;
        OnCaseChanged.Broadcast();
        return false;
    }
    if (State.Evidence.Contains(EvidenceId)) return true;
    State.Evidence.Add(EvidenceId);
    OnCaseChanged.Broadcast();
    return true;
}

bool UTanThuInvestigationSubsystem::SubmitDeduction(FName First, FName Second)
{
    if (State.CurrentNode != Investigation || State.bDeductionSolved || First == Second ||
        !State.Evidence.Contains(First) || !State.Evidence.Contains(Second)) return false;
    if (!((First == Folio && Second == Receipt) || (First == Receipt && Second == Folio))) return false;
    State.bDeductionSolved = true;
    State.Insight += 1;
    State.CurrentNode = Hearing;
    OnCaseChanged.Broadcast();
    return true;
}

void UTanThuInvestigationSubsystem::ResetCase()
{
    State = FArchiveCaseState{};
    OnCaseChanged.Broadcast();
}
