import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DifferenceEquationsSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ディジタルフィルタや離散時間の制御系は、定数係数の線形差分方程式で記述されます。ラプラス変換が微分方程式を代数方程式に変えたように（§6.4）、<InlineMath math="z" /> 変換は差分方程式を代数方程式に変えます。この節では、差分方程式の解をインパルス応答と伝達関数で表し、安定性を極の位置で判定します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">差分方程式の <InlineMath math="z" /> 変換解法</h2>

            <p className="leading-relaxed">
                入力 <InlineMath math="x" /> と出力 <InlineMath math="y" /> が、係数 <InlineMath math="a_k" />、<InlineMath math="b_k" /> の差分方程式で結ばれているとします。入力が始まる前に出力が 0 である（初期休止の）とき、出力はインパルス応答との畳み込みになります。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (差分方程式と伝達関数)">
                <p>複素数 <InlineMath math="a_0 = 1, a_1, \ldots, a_p" /> と <InlineMath math="b_0, \ldots, b_q" /> に対して、差分方程式</p>
                <BlockMath math="\sum_{k=0}^{p}a_ky_{n-k} = \sum_{k=0}^{q}b_kx_{n-k} \quad (n \in \mathbb{Z})" />
                <p>を考える。</p>
                <p>(1) 因果的な入力 <InlineMath math="x" /> に対して、因果的な解 <InlineMath math="y" /> がただ1つ存在する。</p>
                <p>(2) <InlineMath math="x = \delta" /> に対する因果的な解 <InlineMath math="h" />（<b>インパルス応答</b>）について、<InlineMath math="|h_n| \le C\rho^n" />（<InlineMath math="n \ge 0" />）となる定数 <InlineMath math="C, \rho > 0" /> がある。</p>
                <p>(3) 因果的な入力 <InlineMath math="x" /> に対する因果的な解は <InlineMath math="\displaystyle y_n = \sum_{k=0}^{n}h_kx_{n-k}" /> である。</p>
                <p>(4) <InlineMath math="\displaystyle A(z) = \sum_{k=0}^{p}a_kz^{-k}" />、<InlineMath math="\displaystyle B(z) = \sum_{k=0}^{q}b_kz^{-k}" /> とおくと、<InlineMath math="|z| > \rho" /> で <InlineMath math="A(z)H(z) = B(z)" /> である。ここで <InlineMath math="H = \mathcal{Z}[h]" /> である。有理関数 <InlineMath math="H = B/A" /> を<b>伝達関数</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 方程式は <InlineMath math="\displaystyle y_n = \sum_{k=0}^{q}b_kx_{n-k} - \sum_{k=1}^{p}a_ky_{n-k}" /> と書ける。<InlineMath math="n < 0" /> で <InlineMath math="y_n = 0" /> とすると、この式により <InlineMath math="y_0, y_1, y_2, \ldots" /> が順に一意に定まる。<InlineMath math="n < 0" /> では両辺が 0 なので、方程式はすべての <InlineMath math="n" /> で成り立つ。</p>
                <p>(2) <InlineMath math="\displaystyle M = \max(1, \sum_{k\ge 1}|a_k|)" />、<InlineMath math="\displaystyle B_0 = \sum_k|b_k|" />、<InlineMath math="\displaystyle m_n = \max_{j\le n}|h_j|" /> とおく。<InlineMath math="|\delta_j| \le 1" /> なので <InlineMath math="|h_n| \le B_0 + Mm_{n-1}" /> であり、<InlineMath math="M \ge 1" /> から <InlineMath math="m_n \le B_0 + Mm_{n-1}" /> である。<InlineMath math="m_{-1} = 0" /> から帰納的に</p>
                <BlockMath math="m_n \le B_0\sum_{j=0}^{n}M^j \le B_0(n + 1)M^n \le B_0(2M)^n" />
                <p>となり、<InlineMath math="C = B_0" />、<InlineMath math="\rho = 2M" /> とすればよい（<InlineMath math="B_0 = 0" /> なら <InlineMath math="h = 0" /> である）。</p>
                <p>(3) <InlineMath math="\displaystyle w_n = \sum_{j}h_{n-j}x_j" />（和は <InlineMath math="0 \le j \le n" /> の有限和）とおくと、<InlineMath math="w" /> は因果的であり</p>
                <BlockMath math="\begin{aligned} \sum_ka_kw_{n-k} &= \sum_jx_j\sum_ka_kh_{n-j-k} \\ &= \sum_jx_j\sum_kb_k\delta_{n-j-k} \\ &= \sum_kb_kx_{n-k} \end{aligned}" />
                <p>を満たす。(1) の一意性から <InlineMath math="y = w" /> である。</p>
                <p>(4) (2) より <InlineMath math="H" /> は <InlineMath math="|z| > \rho" /> で絶対収束する。<InlineMath math="h" /> の満たす方程式の両辺を <InlineMath math="z" /> 変換すると、シフト則（Proposition 7.2-1）と <InlineMath math="\mathcal{Z}[\delta] = 1" /> から <InlineMath math="A(z)H(z) = B(z)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                1次の差分方程式で、伝達関数からインパルス応答を求めてみます。
            </p>

            <ContentBox type="example" title="Example 7.4-1 (減衰する1次系)">
                <p><InlineMath math="y_n - 0.5y_{n-1} = x_n" /> では <InlineMath math="A(z) = 1 - 0.5z^{-1}" />、<InlineMath math="B(z) = 1" /> なので</p>
                <BlockMath math="H(z) = \frac{1}{1 - 0.5z^{-1}} = \frac{z}{z - 0.5}" />
                <p>であり、Proposition 7.3-1 より <InlineMath math="h_n = 0.5^nu_n" /> である。漸化式 <InlineMath math="h_0 = 1" />、<InlineMath math="h_n = 0.5h_{n-1}" /> からも確かめられる。ステップ入力 <InlineMath math="x = u" /> に対する出力は <InlineMath math="\displaystyle y_n = \sum_{k=0}^{n}0.5^k = 2 - 0.5^n" /> であり、2 に収束する（Example 7.2-3 と一致する）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-2 (発散する1次系)">
                <p><InlineMath math="y_n - 2y_{n-1} = x_n" /> では <InlineMath math="H(z) = z/(z - 2)" /> であり、<InlineMath math="h_n = 2^nu_n" /> である。ステップ入力に対する出力は</p>
                <BlockMath math="y_n = \sum_{k=0}^{n}2^k = 2^{n+1} - 1" />
                <p>であり、有界な入力に対して出力が発散する。極 <InlineMath math="z = 2" /> が単位円の外にあることが原因である（Theorem 7.4-2）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-3 (フィボナッチ数列とビネの公式)">
                <p><InlineMath math="F_0 = 0" />、<InlineMath math="F_1 = 1" />、<InlineMath math="F_{n+2} = F_{n+1} + F_n" /> とする。帰納法で <InlineMath math="0 \le F_n \le 2^n" /> なので、<InlineMath math="\displaystyle X(z) = \sum_{n\ge 0}F_nz^{-n}" /> は <InlineMath math="|z| > 2" /> で絶対収束する。漸化式に片側 <InlineMath math="z" /> 変換のシフト則（Proposition 7.2-2）を使うと</p>
                <BlockMath math="z^2X - z = zX + X" />
                <p>なので <InlineMath math="X(z) = \frac{z}{z^2 - z - 1}" /> である。<InlineMath math="z^2 - z - 1" /> の根を <InlineMath math="\varphi = \frac{1 + \sqrt{5}}{2}" />、<InlineMath math="\psi = \frac{1 - \sqrt{5}}{2}" /> とすると、<InlineMath math="\varphi - \psi = \sqrt{5}" /> より</p>
                <BlockMath math="X(z) = \frac{1}{\sqrt{5}}\Big(\frac{z}{z - \varphi} - \frac{z}{z - \psi}\Big)" />
                <p>である。<InlineMath math="|z| > 2" /> は <InlineMath math="|z| > \varphi" /> に含まれるので、Proposition 7.3-1 よりビネの公式</p>
                <BlockMath math="F_n = \frac{\varphi^n - \psi^n}{\sqrt{5}}" />
                <p>を得る。<InlineMath math="n = 2" /> では <InlineMath math="(\varphi - \psi)(\varphi + \psi)/\sqrt{5} = 1" /> となり、<InlineMath math="F_2 = 1" /> と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">BIBO 安定性</h2>

            <p className="leading-relaxed">
                連続時間の場合（Definition 6.5-2）と同様に、システムが BIBO 安定であるとは、ある定数 <InlineMath math="C" /> について、有界な因果的入力 <InlineMath math="x" /> すべてに対し <InlineMath math="\displaystyle \sup_n|y_n| \le C\sup_n|x_n|" /> となることをいいます。離散時間では、BIBO 安定性は伝達関数の極が単位円の内部にあるかどうかで判定できます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-2 (離散システムの BIBO 安定性)">
                <p>Theorem 7.4-1 の差分方程式について、伝達関数 <InlineMath math="H = B/A" /> を <InlineMath math="z" /> の既約な有理関数として表す。次の3条件は同値である。</p>
                <p>(a) システム <InlineMath math="y = h * x" /> は BIBO 安定である。</p>
                <p>(b) <InlineMath math="\displaystyle \sum_{n\ge 0}|h_n| < \infty" /> である。</p>
                <p>(c) <InlineMath math="H" /> のすべての極が単位円の内部 <InlineMath math="|z| < 1" /> にある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>(b) <InlineMath math="\Rightarrow" /> (a)</b>：<InlineMath math="\displaystyle |y_n| \le \sum_{k=0}^{n}|h_k||x_{n-k}| \le \|h\|_1\sup|x|" /> である。</p>
                <p><b>(a) <InlineMath math="\Rightarrow" /> (b)</b>：BIBO 安定の定数を <InlineMath math="C" /> とし、<InlineMath math="N \ge 0" /> を固定する。<InlineMath math="0 \le k \le N" /> で <InlineMath math="x_k = \overline{h_{N-k}}/|h_{N-k}|" />（<InlineMath math="h_{N-k} = 0" /> なら 0）、それ以外で <InlineMath math="x_k = 0" /> とおくと、<InlineMath math="|x_k| \le 1" /> であり <InlineMath math="\displaystyle y_N = \sum_{k=0}^{N}|h_k|" /> となる。よって <InlineMath math="\displaystyle \sum_{k\le N}|h_k| \le C" /> であり、<InlineMath math="N \to \infty" /> として (b) を得る。</p>
                <p><b>(c) <InlineMath math="\Rightarrow" /> (b)</b>：<InlineMath math="r" /> を <InlineMath math="\rho" /> とすべての極の絶対値より大きくとると、Theorem 7.3-1 より <InlineMath math="h_n" /> は <InlineMath math="H(z)z^{n-1}" /> の極での留数の和である。<InlineMath math="n" /> が十分大きければ原点は極でなく、位数 <InlineMath math="m" /> の極 <InlineMath math="p \neq 0" /> での留数は</p>
                <BlockMath math="\frac{1}{(m - 1)!}\frac{d^{m-1}}{dz^{m-1}}\Big[(z - p)^mH(z)z^{n-1}\Big]_{z=p}" />
                <p>であり、これは <InlineMath math="n" /> の多項式と <InlineMath math="p^n" /> の積である。<InlineMath math="\max|p| < \delta < 1" /> をとると、十分大きな <InlineMath math="n" /> で <InlineMath math="|h_n| \le \delta^n" /> となり、<InlineMath math="\sum|h_n| < \infty" /> である。</p>
                <p><b>(b) <InlineMath math="\Rightarrow" /> (c)</b>：(b) のもとで <InlineMath math="\sum h_nz^{-n}" /> は <InlineMath math="|z| \ge 1" /> で絶対収束し、そこで絶対値は <InlineMath math="\|h\|_1" /> 以下であり、<InlineMath math="|z| > 1" /> で正則である。これは <InlineMath math="|z| > \rho" /> で <InlineMath math="H" /> と一致するので、一致の定理（複素解析）より、<InlineMath math="|z| > 1" /> から <InlineMath math="H" /> の極を除いた連結な開集合で一致する。もし極 <InlineMath math="p" /> が <InlineMath math="|p| \ge 1" /> を満たすなら、<InlineMath math="z = (1 + \varepsilon)p" />（<InlineMath math="\varepsilon > 0" />）とすると、<InlineMath math="\varepsilon \to 0" /> で <InlineMath math="|H(z)| \to \infty" /> となり、<InlineMath math="|H(z)| \le \|h\|_1" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                2次の系で、極の位置とインパルス応答の減衰を確かめます。
            </p>

            <ContentBox type="example" title="Example 7.4-4 (安定な2次系)">
                <p><InlineMath math="H(z) = \frac{z^2}{(z - 0.5)(z + 0.8)}" /> は、差分方程式 <InlineMath math="y_n + 0.3y_{n-1} - 0.4y_{n-2} = x_n" /> の伝達関数である。極 <InlineMath math="0.5" />、<InlineMath math="-0.8" /> は単位円の内部にあるので、BIBO 安定である。<InlineMath math="H/z" /> を部分分数分解すると</p>
                <BlockMath math="\frac{z}{(z - 0.5)(z + 0.8)} = \frac{5/13}{z - 0.5} + \frac{8/13}{z + 0.8}" />
                <p>なので、Proposition 7.3-1 より</p>
                <BlockMath math="h_n = \frac{5}{13}(0.5)^n + \frac{8}{13}(-0.8)^n \quad (n \ge 0)" />
                <p>である。<InlineMath math="h_0 = 1" />、<InlineMath math="h_1 = -0.3" /> は漸化式から直接求めた値と一致し、<InlineMath math="h_n" /> は振動しながら指数的に減衰する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-5 (累積器)">
                <p><InlineMath math="y_n = y_{n-1} + x_n" />（入力の累積和）の伝達関数は <InlineMath math="H(z) = z/(z - 1)" /> であり、極 <InlineMath math="z = 1" /> は単位円上にある。インパルス応答は <InlineMath math="h = u" /> で <InlineMath math="\sum|h_n| = \infty" /> である。実際、有界なステップ入力 <InlineMath math="x = u" /> に対して出力は <InlineMath math="y_n = n + 1" /> であり、有界でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                単位円上での伝達関数の値には、周波数応答としての意味があります。
            </p>

            <ContentBox type="remark" title="周波数応答と離散時間フーリエ変換">
                <p>安定な系では <InlineMath math="H" /> が単位円上で定義され、<InlineMath math="\displaystyle H(e^{i\theta}) = \sum_nh_ne^{-in\theta}" /> は <InlineMath math="h" /> の<b>離散時間フーリエ変換</b>（係数 <InlineMath math="h_n" /> を持つフーリエ級数）です。両側に続く入力 <InlineMath math="x_n = e^{in\theta}" /> に対して出力は <InlineMath math="\displaystyle y_n = \sum_kh_ke^{i(n-k)\theta} = H(e^{i\theta})e^{in\theta}" /> となり、角周波数 <InlineMath math="\theta" /> の正弦波は <InlineMath math="|H(e^{i\theta})|" /> 倍に増幅され、位相が <InlineMath math="\arg H(e^{i\theta})" /> だけずれます。これは連続時間の周波数応答 <InlineMath math="G(i\omega)" />（§6.5）の離散版であり、<InlineMath math="z = e^{sT}" /> によって虚軸 <InlineMath math="s = i\omega" /> が単位円に対応します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「差分方程式と離散システム」を学びました。大切な点を次に整理します。次の第8章では「偏微分方程式への応用」を学びます。
            </p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>初期休止の線形差分方程式の解は、インパルス応答との畳み込み <InlineMath math="y = h * x" /> である。</li>
                    <li>伝達関数は <InlineMath math="H = B/A" /> であり、逆 <InlineMath math="z" /> 変換でインパルス応答が求まる。フィボナッチ数列もこの方法で解ける。</li>
                    <li>BIBO 安定 <InlineMath math="\Leftrightarrow" /> <InlineMath math="\sum|h_n| < \infty" /> <InlineMath math="\Leftrightarrow" /> すべての極が単位円の内部にある。</li>
                    <li>単位円上の値 <InlineMath math="H(e^{i\theta})" /> は周波数応答であり、離散時間フーリエ変換に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
