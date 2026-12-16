import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_3_1 } from '../figures/Figures';

export default function SimpleFunctionApproximation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ルベーグ積分は、まず有限個の値しかとらない関数（単関数）に対して「値 × 測度」の和として定義し、次に一般の関数を単関数で近似して定義します。この節では単関数を導入し、すべての非負値可測関数が単関数の増大列の極限として書けることを示します。以下、<InlineMath math="(X, \mathcal{A})" /> を可測空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単関数の定義</h2>

            <p className="leading-relaxed">
                単関数は、リーマン積分の階段関数にあたるものです。ただし、値が一定になる集合は区間である必要はなく、任意の可測集合でかまいません。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 (単関数)">
                <p>有限個の実数値しかとらない可測関数 <InlineMath math="s: X \to \mathbb{R}" /> を<b>単関数（simple function）</b>という。<InlineMath math="s" /> のとる相異なる値を <InlineMath math="a_1, \dots, a_m" /> とし、<InlineMath math="A_i = \{s = a_i\}" /> とおくと、<InlineMath math="A_i" /> は互いに素な可測集合で <InlineMath math="X = A_1 \cup \dots \cup A_m" /> であり、</p>
                <BlockMath math="s = \sum_{i=1}^m a_i \mathbf{1}_{A_i}" />
                <p>と書ける。これを <InlineMath math="s" /> の<b>標準形（canonical form）</b>という。逆に、可測集合 <InlineMath math="B_j" /> と実数 <InlineMath math="b_j" /> による有限和 <InlineMath math="\displaystyle \sum_j b_j \mathbf{1}_{B_j}" /> は、Proposition 2.2-1 より単関数である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (単関数の標準形)">
                <p><InlineMath math="s = 3 \cdot \mathbf{1}_{[0, 2)} + 2 \cdot \mathbf{1}_{[1, 3)}" /> は、区間が重なっているので標準形ではない。点の位置ごとに値を計算すると、<InlineMath math="[0, 1)" /> では <InlineMath math="3" />、<InlineMath math="[1, 2)" /> では <InlineMath math="3 + 2 = 5" />、<InlineMath math="[2, 3)" /> では <InlineMath math="2" />、それ以外では <InlineMath math="0" /> である。よって標準形は</p>
                <BlockMath math="\begin{aligned} s = {} &3 \cdot \mathbf{1}_{[0, 1)} + 5 \cdot \mathbf{1}_{[1, 2)} \\ &+ 2 \cdot \mathbf{1}_{[2, 3)} + 0 \cdot \mathbf{1}_{\mathbb{R} \setminus [0, 3)} \end{aligned}" />
                <p>である（値 <InlineMath math="0" /> の項は省略することが多い）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                単関数どうしの演算の結果も単関数になります。証明の鍵は、2つの単関数が同時に定数になる「共通の分割」です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (単関数の演算)">
                <p><InlineMath math="s, t" /> を単関数、<InlineMath math="c \in \mathbb{R}" /> とする。このとき <InlineMath math="s + t" />、<InlineMath math="st" />、<InlineMath math="cs" />、<InlineMath math="\max\{s, t\}" />、<InlineMath math="\min\{s, t\}" /> は単関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle s = \sum_{i=1}^m a_i \mathbf{1}_{A_i}" />、<InlineMath math="\displaystyle t = \sum_{j=1}^l b_j \mathbf{1}_{B_j}" /> を標準形とする。<InlineMath math="C_{ij} = A_i \cap B_j" /> は互いに素な可測集合で、<InlineMath math="X" /> を有限個に分割する。<InlineMath math="C_{ij}" /> の上では <InlineMath math="s = a_i" />、<InlineMath math="t = b_j" /> なので、たとえば <InlineMath math="s + t = a_i + b_j" /> である。よって <InlineMath math="s + t" /> などがとる値は、有限個の組 <InlineMath math="(a_i, b_j)" /> から決まる高々 <InlineMath math="ml" /> 個の値である。可測性は Proposition 2.2-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                共通の分割を、具体的な2つの特性関数で作ってみます。
            </p>

            <ContentBox type="example" title="Example 2.3-2 (共通の分割)">
                <p><InlineMath math="s = \mathbf{1}_{[0, 2)}" />、<InlineMath math="t = \mathbf{1}_{[1, 3)}" /> とする。<InlineMath math="[0, 3)" /> を <InlineMath math="[0, 1)" />、<InlineMath math="[1, 2)" />、<InlineMath math="[2, 3)" /> に分けると、各区間で <InlineMath math="s, t" /> はともに定数であり、値の組 <InlineMath math="(s, t)" /> はそれぞれ <InlineMath math="(1, 0)" />、<InlineMath math="(1, 1)" />、<InlineMath math="(0, 1)" /> である。よって</p>
                <BlockMath math="\begin{aligned} s + t &= \mathbf{1}_{[0, 1)} + 2 \cdot \mathbf{1}_{[1, 2)} + \mathbf{1}_{[2, 3)}, \\ st &= \mathbf{1}_{[1, 2)} \end{aligned}" />
                <p>である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調近似定理</h2>

            <p className="leading-relaxed">
                非負値可測関数を単関数で下から近似します。リーマン積分のように定義域を分割するのではなく、値域 <InlineMath math="[0, n)" /> を幅 <InlineMath math="2^{-n}" /> の区間に分け、各区間の逆像の上で関数を切り下げます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (単関数による単調近似)">
                <p><InlineMath math="f: X \to [0, \infty]" /> を可測関数とする。このとき非負値単関数の列 <InlineMath math="s_n" /> で、</p>
                <BlockMath math="0 \le s_1 \le s_2 \le \cdots \le f, \qquad s_n \to f \ (\text{各点})" />
                <p>を満たすものが存在する。さらに <InlineMath math="f" /> が有界ならば、<InlineMath math="s_n" /> は <InlineMath math="f" /> に一様収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n \ge 1" /> と <InlineMath math="k = 1, \dots, n2^n" /> について</p>
                <BlockMath math="\begin{aligned} E_{n,k} &= \{(k - 1)2^{-n} \le f < k2^{-n}\}, \\ F_n &= \{f \ge n\} \end{aligned}" />
                <p>とおき、</p>
                <BlockMath math="s_n = \sum_{k=1}^{n2^n} \frac{k - 1}{2^n} \mathbf{1}_{E_{n,k}} + n \mathbf{1}_{F_n}" />
                <p>と定める。<InlineMath math="E_{n,k}" />、<InlineMath math="F_n" /> は可測で（Definition 2.1-2）、<InlineMath math="X" /> を分割するので、<InlineMath math="s_n" /> は非負値単関数である。言い換えると、<InlineMath math="f(x) < n" /> のとき <InlineMath math="s_n(x) = \lfloor 2^n f(x) \rfloor / 2^n" />、<InlineMath math="f(x) \ge n" /> のとき <InlineMath math="s_n(x) = n" /> である。特に <InlineMath math="s_n \le f" /> である。</p>
                <p><b>単調性</b>：任意の実数 <InlineMath math="y \ge 0" /> について <InlineMath math="2\lfloor y \rfloor \le \lfloor 2y \rfloor" /> なので、<InlineMath math="\lfloor 2^n f \rfloor / 2^n \le \lfloor 2^{n+1} f \rfloor / 2^{n+1}" /> である。これを使って場合を分ける。</p>
                <p>(i) <InlineMath math="f(x) < n" /> のとき、<InlineMath math="s_n(x) = \lfloor 2^n f(x) \rfloor / 2^n \le \lfloor 2^{n+1} f(x) \rfloor / 2^{n+1} = s_{n+1}(x)" /> である。</p>
                <p>(ii) <InlineMath math="n \le f(x) < n + 1" /> のとき、<InlineMath math="s_{n+1}(x) = \lfloor 2^{n+1} f(x) \rfloor / 2^{n+1} \ge n = s_n(x)" /> である。</p>
                <p>(iii) <InlineMath math="f(x) \ge n + 1" /> のとき、<InlineMath math="s_{n+1}(x) = n + 1 > n = s_n(x)" /> である。</p>
                <p><b>収束</b>：<InlineMath math="f(x) < \infty" /> ならば、<InlineMath math="n > f(x)" /> のとき</p>
                <BlockMath math="0 \le f(x) - s_n(x) < 2^{-n}" />
                <p>なので <InlineMath math="s_n(x) \to f(x)" /> である。<InlineMath math="f(x) = \infty" /> ならば <InlineMath math="s_n(x) = n \to \infty" /> である。</p>
                <p><b>一様収束</b>：<InlineMath math="0 \le f \le M" /> ならば、<InlineMath math="n > M" /> のときすべての <InlineMath math="x" /> で <InlineMath math="0 \le f(x) - s_n(x) < 2^{-n}" /> なので、<InlineMath math="s_n" /> は一様収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                構成を具体的な関数で追ってみます。
            </p>

            <ContentBox type="example" title="Example 2.3-3 (近似の計算)">
                <p><InlineMath math="[0, 1]" /> 上の <InlineMath math="f(x) = x" /> について <InlineMath math="s_2" /> を求める。<InlineMath math="f < 2" /> なので <InlineMath math="F_2 = \emptyset" /> であり、<InlineMath math="s_2(x) = \lfloor 4x \rfloor / 4" /> である。</p>
                <BlockMath math="s_2(x) = \begin{cases} 0 & (0 \le x < 1/4) \\ 1/4 & (1/4 \le x < 1/2) \\ 1/2 & (1/2 \le x < 3/4) \\ 3/4 & (3/4 \le x < 1) \\ 1 & (x = 1) \end{cases}" />
                <p>各区間で <InlineMath math="f(x) - s_2(x)" /> は <InlineMath math="0" /> 以上 <InlineMath math="1/4" /> 未満であり、<InlineMath math="0 \le f - s_2 < 1/4" /> が確かめられる。</p>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>単関数による近似。<InlineMath math="f(x)=x" /> の近似 <InlineMath math="s_2(x)=\lfloor4x\rfloor/4" /> は階段状であり、<InlineMath math="0\le f-s_2<1/4" /> を満たす。</>}>
                <Fig2_3_1 />
            </Figure>

            <p className="leading-relaxed">
                符号が変わる関数は、正部分と負部分に分けて近似します。
            </p>

            <ContentBox type="corollary" title="Corollary 2.3-1 (一般の可測関数の近似)">
                <p><InlineMath math="f: X \to \overline{\mathbb{R}}" /> を可測関数とする。このとき単関数の列 <InlineMath math="s_n" /> で、すべての <InlineMath math="n" /> について <InlineMath math="|s_n| \le |f|" /> を満たし、各点で <InlineMath math="s_n \to f" /> となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f^+" />、<InlineMath math="f^-" /> は非負値可測関数なので（Definition 2.2-1）、Theorem 2.3-1 より非負値単関数の列 <InlineMath math="u_n \uparrow f^+" />、<InlineMath math="v_n \uparrow f^-" /> がとれる。<InlineMath math="s_n = u_n - v_n" /> とおく。</p>
                <p><InlineMath math="f^+(x) = 0" /> の点では <InlineMath math="u_n(x) = 0" />、<InlineMath math="f^-(x) = 0" /> の点では <InlineMath math="v_n(x) = 0" /> であり、各点で <InlineMath math="f^+" /> と <InlineMath math="f^-" /> の少なくとも一方は <InlineMath math="0" /> である。よって</p>
                <BlockMath math="|s_n| = u_n + v_n \le f^+ + f^- = |f|" />
                <p>である。また各点で <InlineMath math="u_n, v_n" /> の一方は恒等的に <InlineMath math="0" /> なので、<InlineMath math="s_n \to f^+ - f^- = f" /> である（<InlineMath math="f = \pm\infty" /> の点も含む）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                正部分と負部分を別々に近似し、差をとる様子を確かめます。
            </p>

            <ContentBox type="example" title="Example 2.3-4 (符号を変える関数)">
                <p><InlineMath math="[-1, 1]" /> 上の <InlineMath math="f(x) = x" /> について、<InlineMath math="n = 1" />（刻み <InlineMath math="1/2" />、打ち切り高さ <InlineMath math="1" />）の近似を作る。<InlineMath math="f^+ = \max\{x, 0\}" /> に Theorem 2.3-1 の構成を適用すると</p>
                <BlockMath math="u_1 = \frac{1}{2} \mathbf{1}_{[1/2, 1)} + \mathbf{1}_{\{1\}}" />
                <p>であり、<InlineMath math="f^- = \max\{-x, 0\}" /> については</p>
                <BlockMath math="v_1 = \frac{1}{2} \mathbf{1}_{(-1, -1/2]} + \mathbf{1}_{\{-1\}}" />
                <p>である。よって <InlineMath math="s_1 = u_1 - v_1" /> は、<InlineMath math="x = -1" /> で <InlineMath math="-1" />、<InlineMath math="(-1, -1/2]" /> で <InlineMath math="-1/2" />、<InlineMath math="(-1/2, 1/2)" /> で <InlineMath math="0" />、<InlineMath math="[1/2, 1)" /> で <InlineMath math="1/2" />、<InlineMath math="x = 1" /> で <InlineMath math="1" /> をとり、<InlineMath math="|s_1| \le |f|" /> を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の近似は、ルベーグ積分とリーマン積分の発想の違いをよく表しています。
            </p>

            <ContentBox type="remark" title="リーマン積分との対比：値域を分割する発想">
                <p>リーマン積分は定義域 <InlineMath math="[a, b]" /> を小区間に分割し、各小区間での関数値で近似します。関数が激しく振動すると、どれだけ細かく分割しても近似がうまくいきません。ルベーグ積分は値域を分割し、「値がほぼ <InlineMath math="y" /> になる点の集合」の測度を測ります。ルベーグ自身はこれを、硬貨を数えるときに「手に取った順に足す」のではなく「額面ごとに分けて枚数を数える」方法にたとえました。Theorem 2.3-1 の <InlineMath math="E_{n,k}" /> は区間とは限らない複雑な集合ですが、測度が定義されているので問題になりません。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「単関数による近似」の内容を、次にまとめます。続く §2.4 では「概収束と測度収束」に進みます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限個の値しかとらない可測関数を単関数といい、標準形 <InlineMath math="s = \sum a_i \mathbf{1}_{A_i}" />（<InlineMath math="a_i" /> は相異なり <InlineMath math="A_i = \{s = a_i\}" />）で表す。</li>
                    <li>単関数は和・積・定数倍・最大・最小で閉じている。証明には共通の分割 <InlineMath math="A_i \cap B_j" /> を使う。</li>
                    <li>非負値可測関数は、非負値単関数の増大列の各点極限である。値域を幅 <InlineMath math="2^{-n}" /> で分割して構成し、有界ならば一様収束する。</li>
                    <li>一般の可測関数は、<InlineMath math="|s_n| \le |f|" /> を満たす単関数列の極限である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
