using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Text;
using System.Windows.Forms;

static class Program
{
    const string ResourceName = "MengErRecorder.SetupPayload.exe";

    [STAThread]
    static int Main(string[] args)
    {
        string temp = Path.Combine(Path.GetTempPath(), "MengErRecorder-Setup-" + Guid.NewGuid().ToString("N") + ".exe");
        try
        {
            using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream(ResourceName))
            {
                if (s == null) throw new Exception("安装器资源缺失");
                using (FileStream fs = new FileStream(temp, FileMode.CreateNew, FileAccess.Write, FileShare.None))
                {
                    s.CopyTo(fs);
                }
            }

            ProcessStartInfo psi = new ProcessStartInfo();
            psi.FileName = temp;
            psi.WorkingDirectory = Path.GetDirectoryName(temp);
            psi.UseShellExecute = false;
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < args.Length; i++)
            {
                if (i > 0) sb.Append(' ');
                string a = args[i];
                if (a.IndexOf(' ') < 0 && a.IndexOf('"') < 0) sb.Append(a);
                else sb.Append('"').Append(a.Replace("\"", "\\\"")).Append('"');
            }
            psi.Arguments = sb.ToString();

            using (Process p = Process.Start(psi))
            {
                p.WaitForExit();
                return p.ExitCode;
            }
        }
        catch (Exception ex)
        {
            MessageBox.Show("安装程序启动失败：\n\n" + ex.Message, "猛贰录屏", MessageBoxButtons.OK, MessageBoxIcon.Error);
            return 1;
        }
        finally
        {
            try { if (File.Exists(temp)) File.Delete(temp); } catch { }
        }
    }
}