import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ZTransformPropertiesSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="z" /> 変換にも、ラプラス変換の微分法則・推移法則・畳み込み定理に対応する性質があります。離散時間では、微分の役割を「1つ先の値に進む」シフトが担います。シフトが <InlineMath math="z" /> 倍に変わることで、差分方程式が代数方程式に変わります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シフト則と基本性質</h2>

            <p className="leading-relaxed">
                以下、<InlineMath math="x" /> の <InlineMath math="z" /> 変換を <InlineMath math="X" /> とし、その収束域が開円環 <InlineMath math="r_1 < |z| < r_2" /> を含むとします。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 7.2-1 (<InlineMath math="z" /> 変換の基本性質)</span>}>
                <p>(1) 時間シフト：整数 <InlineMath math="k" /> について、<InlineMath math="y_n = x_{n-k}" /> の変換は <InlineMath math="z^{-k}X(z)" /> である（同じ円環で）。</p>
                <p>(2) スケーリング：<InlineMath math="a \neq 0" /> について、<InlineMath math="y_n = a^nx_n" /> の変換は <InlineMath math="X(z/a)" /> である（<InlineMath math="|a|r_1 < |z| < |a|r_2" /> で）。</p>
                <p>(3) 微分：<InlineMath math="y_n = nx_n" /> の変換は <InlineMath math="-zX'(z)" /> である（同じ開円環で）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="m = n - k" /> とおくと <InlineMath math="\displaystyle \sum_nx_{n-k}z^{-n} = z^{-k}\sum_mx_mz^{-m}" /> である。</p>
                <p>(2) <InlineMath math="\displaystyle \sum_na^nx_nz^{-n} = \sum_nx_n(z/a)^{-n}" /> であり、<InlineMath math="z/a" /> が元の円環に入る条件が <InlineMath math="|a|r_1 < |z| < |a|r_2" /> である。</p>
                <p>(3) ローラン級数は収束する開円環の中で項別に微分できる（複素解析）。<InlineMath math="\displaystyle X'(z) = \sum_n(-n)x_nz^{-n-1}" /> なので <InlineMath math="\displaystyle -zX'(z) = \sum_nnx_nz^{-n}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                これらの性質を使うと、基本的な列の変換から新しい変換が次々に得られます。
            </p>

            <ContentBox type="example" title="Example 7.2-1 (基本性質の適用)">
                <p>(1) <InlineMath math="u_{n-1}" />（<InlineMath math="n \ge 1" /> で 1）の変換は <InlineMath math="z^{-1}\cdot\frac{z}{z - 1} = \frac{1}{z - 1}" />（<InlineMath math="|z| > 1" />）である。</p>
                <p>(2) <InlineMath math="nu_n" /> の変換は、(3) より</p>
                <BlockMath math="-z\frac{d}{dz}\frac{z}{z - 1} = -z\cdot\frac{-1}{(z - 1)^2} = \frac{z}{(z - 1)^2} \qquad (|z| > 1)" />
                <p>である。</p>
                <p>(3) <InlineMath math="na^nu_n" /> の変換は、(2) に (2) のスケーリングを適用して</p>
                <BlockMath math="\frac{z/a}{(z/a - 1)^2} = \frac{az}{(z - a)^2} \qquad (|z| > |a|)" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                初期値問題では、<InlineMath math="n \ge 0" /> の部分だけを扱う片側 <InlineMath math="z" /> 変換を使います。このとき、先に進むシフトでは初期値の項が現れます。ラプラス変換の微分法則 <InlineMath math="\mathcal{L}[f'] = sF - f(0)" /> に対応する公式です。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 7.2-2 (片側 <InlineMath math="z" /> 変換のシフト則)</span>}>
                <p><InlineMath math="\displaystyle X_+(z) = \sum_{n\ge 0}x_nz^{-n}" /> が <InlineMath math="|z| > r" /> で絶対収束するとする。このとき <InlineMath math="|z| > r" /> で次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \sum_{n=0}^{\infty}x_{n+1}z^{-n} &= zX_+(z) - zx_0 \\ \sum_{n=0}^{\infty}x_{n+2}z^{-n} &= z^2X_+(z) - z^2x_0 - zx_1 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m = n + 1" /> とおくと <InlineMath math="\displaystyle \sum_{n\ge 0}x_{n+1}z^{-n} = z\sum_{m\ge 1}x_mz^{-m} = z\big(X_+(z) - x_0\big)" /> である。2つ目の式は、1つ目の式を列 <InlineMath math="(x_{n+1})_{n\ge 0}" /> に適用すると <InlineMath math="z\big(zX_+ - zx_0\big) - zx_1" /> となって得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                簡単な列で、両辺を別々に計算して比べます。
            </p>

            <ContentBox type="example" title="Example 7.2-2 (シフト則の確認)">
                <p><InlineMath math="x_n = 2^n" /> とすると <InlineMath math="X_+(z) = \frac{z}{z - 2}" />（<InlineMath math="|z| > 2" />）である。左辺は <InlineMath math="x_{n+1} = 2\cdot 2^n" /> の片側変換なので <InlineMath math="\frac{2z}{z - 2}" /> である。右辺は</p>
                <BlockMath math="z\cdot\frac{z}{z - 2} - z = \frac{z^2 - z(z - 2)}{z - 2} = \frac{2z}{z - 2}" />
                <p>であり、一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">畳み込み定理と初期値定理</h2>

            <p className="leading-relaxed">
                離散時間の線形システムの出力は、入力とインパルス応答の離散畳み込み <InlineMath math="\displaystyle (h * x)_n = \sum_mh_mx_{n-m}" /> で表されます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (畳み込み定理)">
                <p><InlineMath math="h" />、<InlineMath math="x" /> の変換の収束域を <InlineMath math="D_h" />、<InlineMath math="D_x" /> とし、<InlineMath math="z \in D_h \cap D_x" /> とする。このとき各 <InlineMath math="n" /> で <InlineMath math="\displaystyle y_n = \sum_mh_mx_{n-m}" /> は絶対収束し、<InlineMath math="z" /> は <InlineMath math="y" /> の変換の収束域に属して、次が成り立つ。</p>
                <BlockMath math="Y(z) = H(z)X(z)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\rho = |z|" /> とする。非負項の二重級数なので和の順序を自由に交換でき、<InlineMath math="k = n - m" /> とおくと</p>
                <BlockMath math="\sum_n\sum_m|h_m||x_{n-m}|\rho^{-n} = \sum_m|h_m|\rho^{-m}\sum_k|x_k|\rho^{-k} < \infty" />
                <p>である。左辺が有限なので、各 <InlineMath math="n" /> で <InlineMath math="\displaystyle \sum_m|h_m||x_{n-m}| < \infty" /> であり、<InlineMath math="\displaystyle \sum_n|y_n|\rho^{-n} < \infty" /> でもある。二重級数が絶対収束するので、絶対値を外して同じ変形を行うと <InlineMath math="Y(z) = H(z)X(z)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                畳み込みを直接計算する代わりに、変換の積を部分分数分解して求めてみます。
            </p>

            <ContentBox type="example" title="Example 7.2-3 (畳み込みの計算)">
                <p><InlineMath math="h_n = (0.5)^nu_n" />、<InlineMath math="x_n = u_n" /> とする。<InlineMath math="|z| > 1" /> で</p>
                <BlockMath math="Y(z) = \frac{z}{z - 0.5}\cdot\frac{z}{z - 1} = \frac{2z}{z - 1} - \frac{z}{z - 0.5}" />
                <p>である（<InlineMath math="\frac{z}{(z - 0.5)(z - 1)} = \frac{2}{z - 1} - \frac{1}{z - 0.5}" /> を使った）。よって <InlineMath math="y_n = (2 - 0.5^n)u_n" /> である。直接計算でも <InlineMath math="\displaystyle y_n = \sum_{m=0}^{n}0.5^m = 2 - 0.5^n" />（<InlineMath math="n \ge 0" />）となる。ここで、変換から列を読み取る手順は §7.3 で正当化する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                因果的な列では、<InlineMath math="|z| \to \infty" /> で <InlineMath math="z^{-n}" />（<InlineMath math="n \ge 1" />）の項が消えるので、最初の項が読み取れます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.2-3 (初期値定理)">
                <p><InlineMath math="x" /> を因果的な列とし、その変換が <InlineMath math="|z| > r" /> で収束するとする。このとき <InlineMath math="|z| \to \infty" /> で <InlineMath math="X(z) \to x_0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\rho > r" /> を取り、<InlineMath math="\displaystyle C = \sum_{n\ge 1}|x_n|\rho^{-n} < \infty" /> とおく。<InlineMath math="|z| \ge \rho" />、<InlineMath math="n \ge 1" /> のとき <InlineMath math="|z|^{-n} = \rho^{-n}(\rho/|z|)^n \le \rho^{-n}\rho/|z|" /> なので</p>
                <BlockMath math="|X(z) - x_0| \le \sum_{n\ge 1}|x_n||z|^{-n} \le \frac{C\rho}{|z|} \to 0" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 7.2-3 の変換で、初期値定理を確かめます。
            </p>

            <ContentBox type="example" title="Example 7.2-4 (初期値の読み取り)">
                <p><InlineMath math="X(z) = \frac{z^2}{(z - 1)(z - 0.5)}" />（<InlineMath math="|z| > 1" />）は、<InlineMath math="|z| \to \infty" /> で 1 に収束するので <InlineMath math="x_0 = 1" /> である。Example 7.2-3 より <InlineMath math="x_n = 2 - 0.5^n" /> であり、確かに <InlineMath math="x_0 = 2 - 1 = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、<InlineMath math="z" /> 変換とラプラス変換の関係を見ておきます。
            </p>

            <ContentBox type="remark" title="ラプラス変換との類比">
                <p>連続時間の信号 <InlineMath math="f(t)" /> を間隔 <InlineMath math="T" /> で標本化した列 <InlineMath math="x_n = f(nT)" /> を考えると、<InlineMath math="z = e^{sT}" /> と置くことで <InlineMath math="z^{-n} = e^{-snT}" /> となり、<InlineMath math="z" /> 変換はラプラス変換の積分を和に置き換えたものになります。たとえば <InlineMath math="f(t) = e^{at}" /> では <InlineMath math="\mathcal{Z}[e^{anT}] = z/(z - e^{aT})" /> であり、ラプラス変換の極 <InlineMath math="a" /> が <InlineMath math="z" /> 平面の極 <InlineMath math="e^{aT}" /> に写ります。写像 <InlineMath math="z = e^{sT}" /> は左半平面 <InlineMath math="\mathrm{Re}\,s < 0" /> を単位円の内部に、虚軸を単位円に写すので、連続時間の安定条件「極が左半平面」は離散時間では「極が単位円の内部」に対応します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「<InlineMath math="z" />変換の性質」の内容を、次にまとめます。続く §7.3 では「逆<InlineMath math="z" />変換」に進みます。
            </p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="x_{n-k} \mapsto z^{-k}X(z)" />、<InlineMath math="a^nx_n \mapsto X(z/a)" />、<InlineMath math="nx_n \mapsto -zX'(z)" /> である。</li>
                    <li>片側変換では <InlineMath math="x_{n+1} \mapsto zX_+ - zx_0" />、<InlineMath math="x_{n+2} \mapsto z^2X_+ - z^2x_0 - zx_1" /> と初期値が現れる。</li>
                    <li>離散畳み込みの変換は、収束域の共通部分で積 <InlineMath math="H(z)X(z)" /> になる。</li>
                    <li>因果的な列では <InlineMath math="\displaystyle x_0 = \lim_{z\to\infty}X(z)" /> である。<InlineMath math="z = e^{sT}" /> によりラプラス変換と対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
