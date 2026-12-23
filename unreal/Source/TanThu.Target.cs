using UnrealBuildTool;
public class TanThuTarget : TargetRules
{
    public TanThuTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Game;
        DefaultBuildSettings = BuildSettingsVersion.V5;
        ExtraModuleNames.Add("TanThu");
    }
}
