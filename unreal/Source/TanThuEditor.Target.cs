using UnrealBuildTool;
public class TanThuEditorTarget : TargetRules
{
    public TanThuEditorTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Editor;
        DefaultBuildSettings = BuildSettingsVersion.V5;
        ExtraModuleNames.Add("TanThu");
    }
}
