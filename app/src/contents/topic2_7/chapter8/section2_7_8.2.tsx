import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InfiniteContinuedFractions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §8.1 では有理数の連分数展開が有限で終わることを見ました。本節では無理数に対して同じ手順を適用し、展開が無限に続くことを示します。近似分数の列が無理数に収束することを証明し、逆に任意の部分商の列が一つの無理数を定めることを示して、無理数と無限連分数の一対一対応を確立します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連分数展開のアルゴリズム</h2>

            <p>
                §8.1 の展開は「整数部分を取り出し、残りの逆数をとる」ことのくり返しでした。この操作は有理数に限らず任意の実数に適用できます。そのために、実数の整数部分を表す記号を用意します。
            </p>

            <ContentBox type="definition" title="Definition 8.2-1 (床関数と連分数展開のアルゴリズム)">
                <p>実数 <InlineMath math="x" /> に対し、<InlineMath math="x" /> 以下の最大の整数を <InlineMath math="\lfloor x \rfloor" /> と書き、<InlineMath math="\lfloor \cdot \rfloor" /> を<b>床関数（floor function）</b>という。高校数学ではガウス記号 <InlineMath math="[x]" /> とも書く。</p>
                <p className="mt-2">実数 <InlineMath math="x" /> に対し、<InlineMath math="x_0 = x" /> とし、<InlineMath math="k = 0, 1, 2, \ldots" /> について</p>
                <BlockMath math="a_k = \lfloor x_k \rfloor, \quad x_{k+1} = \frac{1}{x_k - a_k}" />
                <p className="mt-2">と定める（<InlineMath math="x_k = a_k" /> となったら終了する）。得られた <InlineMath math="a_0, a_1, \ldots" /> を <InlineMath math="x" /> の部分商、<InlineMath math="x_k" /> を<b>完全商（complete quotient）</b>という。この手順を<b>連分数展開のアルゴリズム</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 8.2-1 (<InlineMath math="\sqrt{2}" /> の展開)</span>}>
                <p><InlineMath math="x_0 = \sqrt{2} = 1.414\ldots" /> なので <InlineMath math="a_0 = 1" /> であり</p>
                <BlockMath math="x_1 = \frac{1}{\sqrt{2} - 1} = \frac{\sqrt{2} + 1}{(\sqrt{2} - 1)(\sqrt{2} + 1)} = \sqrt{2} + 1 = 2.414\ldots" />
                <p className="mt-2">である。<InlineMath math="a_1 = 2" /> であり</p>
                <BlockMath math="x_2 = \frac{1}{(\sqrt{2} + 1) - 2} = \frac{1}{\sqrt{2} - 1} = \sqrt{2} + 1 = x_1" />
                <p className="mt-2">となる。以後は同じ計算のくり返しなので、部分商は <InlineMath math="1, 2, 2, 2, \ldots" /> と無限に続く。</p>

            </ContentBox>

            <p>
                <InlineMath math="\sqrt{2}" /> では展開が終わりませんでした。これは無理数に共通する性質です。
            </p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (無理数の展開の性質)">
                <p><InlineMath math="x" /> を無理数とする。このとき連分数展開のアルゴリズムは停止せず、すべての <InlineMath math="k \geq 0" /> について <InlineMath math="x_k" /> は無理数、<InlineMath math="k \geq 1" /> について <InlineMath math="x_k > 1" /> かつ <InlineMath math="a_k \geq 1" /> である。さらに、すべての <InlineMath math="k \geq 1" /> について</p>
                <BlockMath math="x = [a_0; a_1, \ldots, a_{k-1}, x_k]" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> についての帰納法で、<InlineMath math="x_k" /> が無理数であることを示す。<InlineMath math="x_0 = x" /> は無理数である。<InlineMath math="x_k" /> が無理数なら、<InlineMath math="x_k - a_k" /> は無理数なので <InlineMath math="0" /> でなく、<InlineMath math="x_{k+1} = 1/(x_k - a_k)" /> が定義されて無理数である（有理数の逆数は有理数だから）。よってアルゴリズムは停止しない。</p>
                <p className="mt-2"><InlineMath math="a_k = \lfloor x_k \rfloor" /> より <InlineMath math="0 \leq x_k - a_k < 1" /> であり、<InlineMath math="x_k" /> は無理数なので <InlineMath math="0 < x_k - a_k < 1" /> である。よって <InlineMath math="x_{k+1} > 1" />、<InlineMath math="a_{k+1} = \lfloor x_{k+1} \rfloor \geq 1" /> である。</p>
                <p className="mt-2">最後の等式も帰納法で示す。<InlineMath math="x_0 = a_0 + (x_0 - a_0) = a_0 + 1/x_1 = [a_0; x_1]" /> である。<InlineMath math="x = [a_0; \ldots, a_{k-1}, x_k]" /> とすると、<InlineMath math="x_k = a_k + 1/x_{k+1}" /> なので <InlineMath math="x = [a_0; \ldots, a_{k-1}, a_k, x_{k+1}]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                円周率 <InlineMath math="\pi" /> に適用してみます。
            </p>

            <ContentBox type="example" title={<span>Example 8.2-2 (<InlineMath math="\pi" /> の展開)</span>}>
                <p><InlineMath math="\pi = 3.14159265\ldots" /> について、小数で計算すると</p>
                <BlockMath math="\begin{aligned} x_1 &= 1/0.14159265\ldots = 7.0625133\ldots, & a_1 &= 7, \\ x_2 &= 1/0.0625133\ldots = 15.996594\ldots, & a_2 &= 15, \\ x_3 &= 1/0.996594\ldots = 1.0034172\ldots, & a_3 &= 1, \\ x_4 &= 1/0.0034172\ldots = 292.63\ldots, & a_4 &= 292 \end{aligned}" />
                <p className="mt-2">なので、<InlineMath math="\pi = [3; 7, 15, 1, 292, \ldots]" /> である。Theorem 8.1-2 の漸化式で近似分数を計算すると</p>
                <BlockMath math="3, \quad \frac{22}{7}, \quad \frac{333}{106}, \quad \frac{355}{113}, \quad \frac{103993}{33102}" />
                <p className="mt-2">を得る。例えば <InlineMath math="p_2 = 15 \cdot 22 + 3 = 333" />、<InlineMath math="q_2 = 15 \cdot 7 + 1 = 106" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束と一意性</h2>

            <p>
                <InlineMath math="\pi" /> の近似分数 <InlineMath math="22/7 = 3.142857\ldots" />、<InlineMath math="355/113 = 3.14159292\ldots" /> は、<InlineMath math="\pi" /> に急速に近づいています。近似分数と <InlineMath math="x" /> との誤差を正確に表す式を導きます。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (近似分数の誤差)">
                <p><InlineMath math="x" /> を無理数とし、<InlineMath math="p_k/q_k" /> をその近似分数とする。すべての <InlineMath math="k \geq 0" /> について</p>
                <BlockMath math="x - \frac{p_k}{q_k} = \frac{(-1)^k}{q_k(x_{k+1} q_k + q_{k-1})}" />
                <p className="mt-2">が成り立つ。したがって</p>
                <BlockMath math="\left| x - \frac{p_k}{q_k} \right| < \frac{1}{q_k q_{k+1}}" />
                <p className="mt-2">であり、偶数番目の近似分数は <InlineMath math="x" /> より小さく、奇数番目の近似分数は <InlineMath math="x" /> より大きい。さらに <InlineMath math="k \to \infty" /> のとき <InlineMath math="p_k/q_k \to x" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 8.2-1 と Theorem 8.1-2 より <InlineMath math="x = [a_0; \ldots, a_k, x_{k+1}] = (x_{k+1} p_k + p_{k-1})/(x_{k+1} q_k + q_{k-1})" /> である（<InlineMath math="k = 0" /> のときも <InlineMath math="p_{-1} = 1" />、<InlineMath math="q_{-1} = 0" /> で成り立つ）。よって</p>
                <BlockMath math="\begin{aligned} x - \frac{p_k}{q_k} &= \frac{q_k(x_{k+1} p_k + p_{k-1}) - p_k(x_{k+1} q_k + q_{k-1})}{q_k(x_{k+1} q_k + q_{k-1})} \\ &= \frac{q_k p_{k-1} - p_k q_{k-1}}{q_k(x_{k+1} q_k + q_{k-1})} \end{aligned}" />
                <p className="mt-2">であり、Theorem 8.1-3 より分子は <InlineMath math="-(-1)^{k-1} = (-1)^k" /> である。</p>
                <p className="mt-2"><InlineMath math="q_k" /> はすべて正である。実際 <InlineMath math="q_0 = 1" />、<InlineMath math="q_1 = a_1 \geq 1" /> であり、<InlineMath math="a_k \geq 1" /> なので <InlineMath math="q_k = a_k q_{k-1} + q_{k-2} \geq q_{k-1} + q_{k-2} > 0" /> である。分母は正なので、誤差の符号は <InlineMath math="(-1)^k" /> であり、偶数番目は <InlineMath math="x" /> より小さく、奇数番目は大きい。さらに <InlineMath math="x_{k+1} > a_{k+1}" />（<InlineMath math="x_{k+1}" /> は無理数）なので</p>
                <BlockMath math="x_{k+1} q_k + q_{k-1} > a_{k+1} q_k + q_{k-1} = q_{k+1}" />
                <p className="mt-2">であり、誤差の絶対値は <InlineMath math="1/(q_k q_{k+1})" /> より小さい。</p>
                <p className="mt-2">最後に、<InlineMath math="q_k \geq q_{k-1} + q_{k-2}" /> とフィボナッチ数列の定義（Definition 1.4-2）を比べると、帰納法で <InlineMath math="q_k \geq F_{k+1}" /> がわかる（<InlineMath math="q_0 = 1 = F_1" />、<InlineMath math="q_1 \geq 1 = F_2" />）。フィボナッチ数列は <InlineMath math="F_{k+1} \geq k" />（<InlineMath math="k \geq 1" />）をみたすので <InlineMath math="q_k \to \infty" /> であり、誤差は <InlineMath math="1/q_k^2 \to 0" /> より小さい（<InlineMath math="q_{k+1} \geq q_k" />）。よって <InlineMath math="p_k/q_k \to x" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="\sqrt{2}" /> で、近似分数が両側から交互に近づく様子を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 8.2-3 (<InlineMath math="\sqrt{2}" /> の近似分数)</span>}>
                <p><InlineMath math="\sqrt{2} = [1; 2, 2, 2, \ldots]" /> の近似分数は、<InlineMath math="p_k = 2p_{k-1} + p_{k-2}" />、<InlineMath math="q_k = 2q_{k-1} + q_{k-2}" /> より</p>
                <BlockMath math="\frac{1}{1}, \quad \frac{3}{2}, \quad \frac{7}{5}, \quad \frac{17}{12}, \quad \frac{41}{29}, \quad \ldots" />
                <p className="mt-2">である。小数で書くと <InlineMath math="1" />、<InlineMath math="1.5" />、<InlineMath math="1.4" />、<InlineMath math="1.41666\ldots" />、<InlineMath math="1.41379\ldots" /> で、<InlineMath math="\sqrt{2} = 1.41421\ldots" /> の両側に交互に並ぶ。例えば <InlineMath math="k = 2" /> では <InlineMath math="|\sqrt{2} - 7/5| = 0.01421\ldots" /> であり、Theorem 8.2-1 の上限 <InlineMath math="1/(q_2 q_3) = 1/60 = 0.01666\ldots" /> より小さい。</p>

            </ContentBox>

            <p>
                これまでは無理数から出発して部分商を作りました。逆に、部分商の列を任意に与えたとき、それは何らかの無理数の展開になっているでしょうか。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-2 (無限連分数の存在と一意性)">
                <p>整数 <InlineMath math="a_0" /> と正の整数 <InlineMath math="a_1, a_2, \ldots" /> の任意の無限列について、近似分数 <InlineMath math="C_k = [a_0; a_1, \ldots, a_k]" /> は <InlineMath math="k \to \infty" /> で収束する。その極限 <InlineMath math="\alpha" /> は無理数であり、<InlineMath math="\alpha" /> に連分数展開のアルゴリズムを適用すると、部分商はもとの列 <InlineMath math="a_0, a_1, a_2, \ldots" /> に一致する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>収束を示す。Theorem 8.1-2 より <InlineMath math="C_k = p_k/q_k" /> であり、Theorem 8.1-3 より</p>
                <BlockMath math="\begin{aligned} C_k - C_{k-1} &= \frac{p_k q_{k-1} - p_{k-1} q_k}{q_k q_{k-1}} \\ &= \frac{(-1)^{k-1}}{q_k q_{k-1}} \end{aligned}" />
                <p className="mt-2">である。Theorem 8.2-1 の証明と同様に <InlineMath math="q_k" /> は正で単調非減少、<InlineMath math="q_k \geq F_{k+1}" /> である。<InlineMath math="m > k" /> について <InlineMath math="C_m - C_k" /> は符号が交互に変わり絶対値が単調非増加な項の和なので、その絶対値は最初の項以下であり</p>
                <BlockMath math="|C_m - C_k| \leq \frac{1}{q_{k+1} q_k} \leq \frac{1}{F_{k+1}^2}" />
                <p className="mt-2">となる。右辺は <InlineMath math="k \to \infty" /> で <InlineMath math="0" /> に収束するので <InlineMath math="(C_k)" /> はコーシー列であり、極限 <InlineMath math="\alpha" /> が存在する。</p>
                <p className="mt-2">部分商の一致を示す。各 <InlineMath math="j" /> について、末尾の列 <InlineMath math="a_j, a_{j+1}, \ldots" /> にも同じ議論が使えるので、極限 <InlineMath math="\displaystyle \alpha_j = \lim_{m \to \infty} [a_j; a_{j+1}, \ldots, a_m]" /> が存在し、<InlineMath math="\alpha_0 = \alpha" /> である。<InlineMath math="[a_j; a_{j+1}, \ldots, a_m] = a_j + 1/[a_{j+1}; \ldots, a_m]" /> で <InlineMath math="m \to \infty" /> とすると（分母は <InlineMath math="a_{j+1} \geq 1" /> 以上なので極限をとれる）</p>
                <BlockMath math="\alpha_j = a_j + \frac{1}{\alpha_{j+1}}" />
                <p className="mt-2">である。<InlineMath math="[a_{j+1}; \ldots, a_m] \geq a_{j+1} \geq 1" /> より <InlineMath math="\alpha_{j+1} \geq 1" /> であり、上の式を <InlineMath math="j + 1" /> に使うと <InlineMath math="\alpha_{j+1} = a_{j+1} + 1/\alpha_{j+2} > a_{j+1} \geq 1" /> である。よって <InlineMath math="0 < 1/\alpha_{j+1} < 1" /> であり、<InlineMath math="a_j = \lfloor \alpha_j \rfloor" />、<InlineMath math="1/(\alpha_j - a_j) = \alpha_{j+1}" /> となる。これは、<InlineMath math="\alpha" /> に連分数展開のアルゴリズムを適用したときの完全商が <InlineMath math="x_j = \alpha_j" />、部分商が <InlineMath math="a_j" /> であることを意味する（<InlineMath math="j" /> についての帰納法）。</p>
                <p className="mt-2">無理性を示す。<InlineMath math="\alpha" /> が有理数なら、アルゴリズムは Theorem 8.1-1 の互除法と同じ計算になり有限回で停止するが、上で見たように部分商は無限に続くので矛盾する。よって <InlineMath math="\alpha" /> は無理数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理と Proposition 8.2-1、Theorem 8.2-1 により、無理数と無限の部分商の列が一対一に対応することがわかりました。そこで次のように定義します。
            </p>

            <ContentBox type="definition" title="Definition 8.2-2 (無限連分数)">
                <p>整数 <InlineMath math="a_0" /> と正の整数 <InlineMath math="a_1, a_2, \ldots" /> について、Theorem 8.2-2 の極限を</p>
                <BlockMath math="[a_0; a_1, a_2, \ldots] = \lim_{k \to \infty} [a_0; a_1, \ldots, a_k]" />
                <p className="mt-2">と書き、<b>無限連分数（infinite continued fraction）</b>という。無理数 <InlineMath math="x" /> について、アルゴリズムで得た部分商による表示 <InlineMath math="x = [a_0; a_1, a_2, \ldots]" /> を <InlineMath math="x" /> の<b>連分数展開</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 8.2-4 (黄金比)">
                <p><InlineMath math="\alpha = [1; 1, 1, 1, \ldots]" /> を考える。Theorem 8.2-2 の証明より <InlineMath math="\alpha = 1 + 1/\alpha_1" /> であり、末尾の列も <InlineMath math="1, 1, \ldots" /> なので <InlineMath math="\alpha_1 = \alpha" /> である。よって <InlineMath math="\alpha = 1 + 1/\alpha" />、すなわち <InlineMath math="\alpha^2 - \alpha - 1 = 0" /> であり、<InlineMath math="\alpha > 1" /> より</p>
                <BlockMath math="\alpha = \frac{1 + \sqrt{5}}{2} = 1.6180\ldots" />
                <p className="mt-2">である。これは黄金比である。近似分数は、漸化式 <InlineMath math="p_k = p_{k-1} + p_{k-2}" />、<InlineMath math="q_k = q_{k-1} + q_{k-2}" /> と初期値から <InlineMath math="p_k = F_{k+2}" />、<InlineMath math="q_k = F_{k+1}" /> となり、<InlineMath math="1, 2, 3/2, 5/3, 8/5, \ldots" /> と隣り合うフィボナッチ数の比になる。</p>

            </ContentBox>

            <p>
                黄金比は部分商がすべて <InlineMath math="1" /> という、最も単純な連分数をもちます。他の有名な定数の連分数も見ておきましょう。
            </p>

            <ContentBox type="remark" title={<span><InlineMath math="\pi" /> と <InlineMath math="e" /> の連分数</span>}>
                <p><InlineMath math="\pi" /> の部分商 <InlineMath math="3, 7, 15, 1, 292, 1, 1, 1, 2, \ldots" /> には、規則性が何も知られていません。一方、自然対数の底 <InlineMath math="e" /> は</p>
                <BlockMath math="e = [2; 1, 2, 1, 1, 4, 1, 1, 6, 1, 1, 8, \ldots]" />
                <p className="mt-2">という規則正しい展開をもつことをオイラーが示しました。<InlineMath math="\pi" /> の近似分数 <InlineMath math="355/113" /> は5世紀の中国の祖沖之が「密率」として用いた値で、小数第6位まで正しい驚くべき近似です。これは直後の部分商 <InlineMath math="292" /> が非常に大きいためで、その理由は §8.3 で明らかになります。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「無理数の無限連分数展開」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §8.3 では「近似分数と最良近似」を扱います。
            </p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>実数 <InlineMath math="x" /> の連分数展開は <InlineMath math="a_k = \lfloor x_k \rfloor" />、<InlineMath math="x_{k+1} = 1/(x_k - a_k)" /> のくり返しで得られる。</li>
                    <li><InlineMath math="x" /> が無理数なら展開は無限に続き、<InlineMath math="x = [a_0; \ldots, a_{k-1}, x_k]" /> が成り立つ（Proposition 8.2-1）。</li>
                    <li>近似分数は <InlineMath math="|x - p_k/q_k| < 1/(q_k q_{k+1})" /> をみたし、<InlineMath math="x" /> の両側に交互に並んで <InlineMath math="x" /> に収束する（Theorem 8.2-1）。</li>
                    <li>任意の部分商の列は一つの無理数を定め、その展開はもとの列に一致する（Theorem 8.2-2）。無理数と無限単純連分数は一対一に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
