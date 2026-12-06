import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PolynomialRingsOverUFD() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}[x]" /> は PID ではありませんが、整数係数の多項式も一意に既約分解されます。この節では、ガウスの補題を使って、UFD 上の多項式環が UFD であることを証明します。帰納法により、<InlineMath math="\mathbb{Z}[x_1, \ldots, x_n]" /> や体上の多変数多項式環も UFD であることが分かります。以下、<InlineMath math="D" /> は UFD、<InlineMath math="K" /> はその商体とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="D[x]" /> の既約元</h2>

            <p className="leading-relaxed">
                まず、<InlineMath math="D[x]" /> の既約元を決定します。<InlineMath math="D[x]^\times = D^\times" />（Theorem 4.1-1）であることに注意すると、既約元は定数の既約元と、次数正の原始的な既約多項式に分かれます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 8.3-1 (<InlineMath math="D[x]" /> の既約元)</span>}>
                <p><InlineMath math="D[x]" /> の既約元は、次のいずれかである。</p>
                <p className="mt-2">(1) <InlineMath math="D" /> の既約元（定数多項式として）</p>
                <p className="mt-2">(2) 次数が正の原始多項式で、<InlineMath math="K[x]" /> で既約なもの</p>
                <p className="mt-2">逆に (1)、(2) の元は <InlineMath math="D[x]" /> の既約元である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> を <InlineMath math="D[x]" /> の既約元とする。<InlineMath math="\deg f = 0" /> なら <InlineMath math="f \in D" /> であり、<InlineMath math="D" /> での分解は <InlineMath math="D[x]" /> での分解でもあり、単元群は共通なので、<InlineMath math="f" /> は <InlineMath math="D" /> の既約元である。<InlineMath math="\deg f \geq 1" /> なら、<InlineMath math="f = c(f) f_0" /> で <InlineMath math="f_0" /> は単元でないので、既約性より <InlineMath math="c(f)" /> は単元、すなわち <InlineMath math="f" /> は原始的である。Corollary 8.2-1 より <InlineMath math="f" /> は <InlineMath math="K[x]" /> で既約である。</p>
                <p className="mt-2">逆に、<InlineMath math="D" /> の既約元 <InlineMath math="p" /> が <InlineMath math="p = gh" />（<InlineMath math="g, h \in D[x]" />）なら、次数を比べて <InlineMath math="g, h \in D" /> なので、一方は単元である。(2) の元が <InlineMath math="D[x]" /> で既約であることは Corollary 8.2-1 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}[x]" /> で具体的に分類してみます。
            </p>

            <ContentBox type="example" title={<span>Example 8.3-1 (<InlineMath math="\mathbb{Z}[x]" /> の既約元)</span>}>
                <p><InlineMath math="2" /> は (1) の型の既約元である。<InlineMath math="x" /> と <InlineMath math="2x + 1" /> は原始的な 1 次式で、<InlineMath math="\mathbb{Q}[x]" /> で既約なので、(2) の型の既約元である。一方 <InlineMath math="2x + 2 = 2(x + 1)" /> は原始的でないので既約元でない。これは <InlineMath math="\mathbb{Q}[x]" /> では既約（単元 <InlineMath math="2" /> 倍の 1 次式）であることと対照的である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一意分解性の継承</h2>

            <p className="leading-relaxed">
                証明では、Theorem 7.2-1 により、既約元への分解の存在と、既約元が素元であることを示します。前者は <InlineMath math="K[x]" /> での分解と内容の分解を組み合わせ、後者は 2 つの型の既約元ごとに確かめます。型 (1) については、係数を <InlineMath math="D/(p)" /> に還元する写像 <InlineMath math="D[x] \to (D/(p))[x]" /> が全射で、その核がすべての係数が <InlineMath math="p" /> で割り切れる多項式全体 <InlineMath math="pD[x]" /> であることを使います。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 8.3-1 (<InlineMath math="D" /> が UFD なら <InlineMath math="D[x]" /> も UFD)</span>}>
                <p><InlineMath math="D" /> が UFD ならば、<InlineMath math="D[x]" /> も UFD である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>分解の存在。</b><InlineMath math="f \in D[x]" /> を <InlineMath math="0" /> でも単元でもない元とし、<InlineMath math="f = c(f) f_0" /> と書く。<InlineMath math="c(f)" /> は <InlineMath math="D" /> で既約元の積に分解されるか単元である。<InlineMath math="\deg f_0 \geq 1" /> なら、<InlineMath math="K[x]" /> は UFD なので（Corollary 7.3-1）<InlineMath math="f_0 = F_1 \cdots F_k" />（<InlineMath math="F_i" /> は <InlineMath math="K[x]" /> の既約元）と分解される。<InlineMath math="F_i = a_i P_i" />（<InlineMath math="a_i \in K^\times" />、<InlineMath math="P_i" /> は原始的）と書くと、<InlineMath math="P_i" /> は <InlineMath math="K[x]" /> で既約なので、Proposition 8.3-1 より <InlineMath math="D[x]" /> の既約元である。<InlineMath math="f_0 = (a_1 \cdots a_k) P_1 \cdots P_k" /> で <InlineMath math="P_1 \cdots P_k" /> はガウスの補題より原始的なので、Lemma 8.2-1 の一意性より <InlineMath math="a_1 \cdots a_k = u \in D^\times" /> である。よって <InlineMath math="f = c(f) \cdot u P_1 \cdots P_k" /> は既約元の積である。</p>
                <p className="mt-2"><b>型 (1) の既約元は素元。</b><InlineMath math="p" /> を <InlineMath math="D" /> の既約元とすると、<InlineMath math="p" /> は <InlineMath math="D" /> の素元なので <InlineMath math="D/(p)" /> は整域であり、<InlineMath math="D[x]/pD[x] \cong (D/(p))[x]" /> も整域である（Theorem 4.1-1）。よって <InlineMath math="pD[x]" /> は素イデアルで、<InlineMath math="p" /> は <InlineMath math="D[x]" /> の素元である。</p>
                <p className="mt-2"><b>型 (2) の既約元は素元。</b><InlineMath math="P" /> を型 (2) の既約元とし、<InlineMath math="P \mid gh" />（<InlineMath math="g, h \in D[x]" />）とする。<InlineMath math="K[x]" /> は PID で <InlineMath math="P" /> はその既約元なので素元であり（Theorem 7.1-1）、たとえば <InlineMath math="K[x]" /> で <InlineMath math="P \mid g" />、すなわち <InlineMath math="g = PQ" />（<InlineMath math="Q \in K[x]" />）となる。<InlineMath math="g = 0" /> なら明らかなので <InlineMath math="g \neq 0" /> とし、<InlineMath math="Q = aQ_0" />（<InlineMath math="Q_0" /> は原始的）と書くと <InlineMath math="g = a \cdot PQ_0" /> で、<InlineMath math="PQ_0" /> は原始的である。Lemma 8.2-1 より <InlineMath math="a \sim c(g) \in D" /> なので、<InlineMath math="Q = aQ_0 \in D[x]" /> であり、<InlineMath math="D[x]" /> で <InlineMath math="P \mid g" /> である。</p>
                <p className="mt-2">以上と Theorem 7.2-1 より、<InlineMath math="D[x]" /> は UFD である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                変数を 1 つずつ増やすと、多変数の場合も UFD であることが分かります。
            </p>

            <ContentBox type="corollary" title="Corollary 8.3-1 (多変数多項式環は UFD)">
                <p><InlineMath math="D" /> が UFD ならば <InlineMath math="D[x_1, \ldots, x_n]" /> は UFD である。特に <InlineMath math="\mathbb{Z}[x_1, \ldots, x_n]" /> と、体 <InlineMath math="F" /> 上の <InlineMath math="F[x_1, \ldots, x_n]" /> は UFD である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D[x_1, \ldots, x_n] = D[x_1, \ldots, x_{n-1}][x_n]" /> なので、Theorem 8.3-1 を用いた <InlineMath math="n" /> についての帰納法で従う。<InlineMath math="\mathbb{Z}" /> と体は UFD である（Corollary 7.3-1、Theorem 7.5-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の手順に従って、整数係数の多項式を既約分解してみます。
            </p>

            <ContentBox type="example" title={<span>Example 8.3-2 (<InlineMath math="\mathbb{Z}[x]" /> での既約分解)</span>}>
                <p><InlineMath math="f = 6x^2 + 6x - 12" /> の内容は <InlineMath math="6" /> で、<InlineMath math="f = 6(x^2 + x - 2)" /> である。<InlineMath math="x^2 + x - 2 = (x + 2)(x - 1)" /> なので</p>
                <BlockMath math="6x^2 + 6x - 12 = 2 \cdot 3 \cdot (x + 2)(x - 1)" />
                <p>が <InlineMath math="\mathbb{Z}[x]" /> での既約分解である。<InlineMath math="2, 3" /> は型 (1)、<InlineMath math="x + 2, x - 1" /> は型 (2) の既約元である。<InlineMath math="\mathbb{Q}[x]" /> では <InlineMath math="6" /> は単元なので、既約分解は <InlineMath math="6 \cdot (x + 2)(x - 1)" />（単元倍と 2 つの 1 次式）となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この定理により、UFD は PID よりも真に広いクラスであることが確定します。
            </p>

            <ContentBox type="remark" title="UFD だが PID でない例">
                <p>Theorem 8.3-1 より <InlineMath math="\mathbb{Z}[x]" /> と <InlineMath math="F[x, y]" /> は UFD ですが、Proposition 6.1-1 と Example 8.1-3 より PID ではありません。一方、<InlineMath math="F[x]" /> は PID です。体上の 1 変数と多変数で性質が大きく変わるのは、<InlineMath math="F[x]" /> がユークリッド整域であるのに対し、<InlineMath math="F[x, y]" /> では素イデアルの鎖 <InlineMath math="(0) \subsetneq (x) \subsetneq (x, y)" /> が長さ 2 になる（§6.3 の備考）からです。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="D[x]" /> の既約元は、<InlineMath math="D" /> の既約元と、<InlineMath math="K[x]" /> で既約な次数正の原始多項式である。</li>
                    <li><InlineMath math="D" /> が UFD なら <InlineMath math="D[x]" /> も UFD であり、帰納的に <InlineMath math="D[x_1, \ldots, x_n]" /> も UFD である。</li>
                    <li><InlineMath math="\mathbb{Z}[x]" /> での既約分解は、内容の素因数分解と、<InlineMath math="\mathbb{Q}[x]" /> での原始的な既約因子の積である。</li>
                    <li><InlineMath math="\mathbb{Z}[x]" /> と <InlineMath math="F[x, y]" /> は UFD だが PID でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
