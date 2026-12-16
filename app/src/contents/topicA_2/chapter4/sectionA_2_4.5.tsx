import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_5_1, Fig4_5_2 } from '../figures/Figures';

export default function ApplicationsOfPolya() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ポリアの計数定理を使うと、対称性のある数え上げの多くは、巡回指標を求めて代入するという同じ手順で解けます。この節では、典型的な3種類の問題に応用します。</p>

            <p className="leading-relaxed">1つ目はネックレスで、円形に並んだビーズの色の並びを、回転で重なるものを同じとみなして数えます。その副産物として、整数論のフェルマーの小定理が組合せ論的に証明できます。2つ目は、回転できる盤と立方体の塗り分けです。3つ目は、ポリアがこの理論を作った動機でもある、化学の異性体（いせいたい）の数え上げです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ネックレス</h2>

            <p className="leading-relaxed">円周上に等間隔に並んだ <InlineMath math="n" /> 個のビーズを <InlineMath math="k" /> 色で塗ったものを考え、回転で重なるものを同じとみなします。こうして同じとみなした類を、長さ <InlineMath math="n" />、<InlineMath math="k" /> 色の <b>ネックレス（necklace）</b>といいます。これは、正 <InlineMath math="n" /> 角形の頂点の <InlineMath math="k" /> 色の着色への、回転の群 <InlineMath math="C_n" /> の作用の軌道です。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (ネックレスの個数)">
                <p>長さ <InlineMath math="n" />、<InlineMath math="k" /> 色のネックレスの個数は、次のとおりである。</p>
                <BlockMath math="N(n, k) = \frac{1}{n}\sum_{d \mid n}\phi(d)\,k^{n/d}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 4.4-1 より、ネックレスの個数は <InlineMath math="Z(C_n; k, \ldots, k)" /> である。Proposition 4.3-1 の巡回指標で、各 <InlineMath math="z_d" /> に <InlineMath math="k" /> を代入すれば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式を小さな場合に使ってみます。巡回指標はすでに Example 4.3-3 で求めてあります。</p>

            <ContentBox type="example" title={<span>Example 4.5-1 (<InlineMath math="n = 6" />, <InlineMath math="k = 2" />)</span>}>
                <p>Example 4.3-3 の <InlineMath math="Z(C_6)" /> に <InlineMath math="k = 2" /> を代入すると、次を得る。</p>
                <BlockMath math="\frac{1}{6}(2^6 + 2^3 + 2 \cdot 2^2 + 2 \cdot 2) = \frac{84}{6} = 14" />
                <p>6個のビーズを2色で塗ったネックレスは14個ある。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-2 (黒3個と白3個のネックレス)">
                <p>黒3個・白3個のネックレスの個数は、在庫 <InlineMath math="Z(C_6; p_1, \ldots, p_6)" />（<InlineMath math="p_i = b^i + w^i" />）の <InlineMath math="b^3w^3" /> の係数である。各項の <InlineMath math="b^3w^3" /> の係数は次のとおりである。</p>
                <p className="mt-2">(1) <InlineMath math="(b + w)^6" /> では <InlineMath math="\binom{6}{3} = 20" />。</p>
                <p>(2) <InlineMath math="(b^2 + w^2)^3" /> では、<InlineMath math="b" /> の指数がいつも偶数なので <InlineMath math="0" />。</p>
                <p>(3) <InlineMath math="(b^3 + w^3)^2" /> では <InlineMath math="2" /> で、巡回指標の係数 <InlineMath math="2" /> を掛けて <InlineMath math="4" />。</p>
                <p>(4) <InlineMath math="b^6 + w^6" /> では <InlineMath math="0" />。</p>
                <p className="mt-2">よって個数は <InlineMath math="(20 + 0 + 4 + 0)/6 = 4" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.5-1" caption="Example 4.5-2 の黒3個・白3個のネックレス4個。中央の2つは互いの鏡像で、回転では重ならない">
                <Fig4_5_1 />
            </Figure>

            <p className="leading-relaxed">図の中央の2つは、裏返せば重なりますが、回転だけでは重なりません。ネックレスの数え上げから、整数論の有名な定理が出てきます。素数 <InlineMath math="p" /> では <InlineMath math="p" /> の約数は <InlineMath math="1" /> と <InlineMath math="p" /> だけで、<InlineMath math="\phi(p) = p - 1" /> だからです。</p>

            <ContentBox type="corollary" title="Corollary 4.5-1 (フェルマーの小定理)">
                <p><InlineMath math="p" /> を素数、<InlineMath math="k" /> を正の整数とすると、<InlineMath math="k^p - k" /> は <InlineMath math="p" /> で割り切れる。すなわち、次が成り立つ。</p>
                <BlockMath math="k^p \equiv k \pmod{p}" />
                <p>ここで <InlineMath math="a \equiv b \pmod{p}" /> は、<InlineMath math="a - b" /> が <InlineMath math="p" /> で割り切れることを表す（合同式）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.5-1 で <InlineMath math="n = p" /> とすると、次を得る。</p>
                <BlockMath math="N(p, k) = \frac{1}{p}\bigl(k^p + (p - 1)k\bigr)" />
                <p><InlineMath math="N(p, k)" /> はネックレスの個数なので整数である。よって <InlineMath math="k^p + (p-1)k = (k^p - k) + pk" /> は <InlineMath math="p" /> で割り切れ、<InlineMath math="k^p - k" /> も <InlineMath math="p" /> で割り切れる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">回転する盤と立方体</h2>

            <p className="leading-relaxed">平面の盤や立体の面の塗り分けも、まず群の各元が塗る場所をどう入れ替えるかを調べ、巡回指標を作れば数えられます。</p>

            <ContentBox type="example" title={<span>Example 4.5-3 (<InlineMath math="3 \times 3" /> の盤)</span>}>
                <p><InlineMath math="3 \times 3" /> の正方形の盤の9マスを2色で塗り、盤の回転 <InlineMath math="C_4" /> で重なるものを同じとみなす。<InlineMath math="\pm 90^\circ" /> の回転は、中央のマスを固定し、4つの角のマスと4つの辺のマスをそれぞれ巡回させるので、型は <InlineMath math="z_1z_4^2" /> である。<InlineMath math="180^\circ" /> の回転は、中央を固定し、向かい合うマスを4組入れ替えるので、型は <InlineMath math="z_1z_2^4" /> である。</p>
                <BlockMath math="Z = \frac{1}{4}(z_1^9 + 2z_1z_4^2 + z_1z_2^4)" />
                <p>すべての変数に <InlineMath math="2" /> を代入すると、種類は次のとおりである。</p>
                <BlockMath math="\frac{1}{4}(512 + 2 \cdot 8 + 32) = \frac{560}{4} = 140" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-4 (立方体の面の塗り分け)">
                <p>立方体の6つの面を2色で塗り、回転で重なるものを同じとみなす。Example 4.3-5 の巡回指標のすべての変数に <InlineMath math="2" /> を代入すると、種類は次のとおりである。</p>
                <BlockMath math="\begin{aligned} &\frac{1}{24}(64 + 6 \cdot 8 + 3 \cdot 16 + 6 \cdot 8 + 8 \cdot 4) \\ &= \frac{240}{24} = 10 \end{aligned}" />
                <p>黒の面の個数が <InlineMath math="0, 1, 5, 6" /> のときは1種類ずつ、<InlineMath math="2" /> と <InlineMath math="4" /> のときは隣り合うか向かい合うかで2種類ずつ、<InlineMath math="3" /> のときは3面が1つの頂点に集まるか否かで2種類あり、合計10種類である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">化学の異性体</h2>

            <p className="leading-relaxed">ベンゼンは、6個の炭素原子が正六角形の環をなし、各炭素原子に水素原子が1個ずつついた分子です。水素原子のいくつかを塩素原子に置き換えると、置き換える位置によって性質の違う分子ができます。このように、原子の種類と個数は同じでも構造が違う分子を、<b>異性体（isomer）</b>といいます。</p>

            <ContentBox type="example" title="Example 4.5-5 (ジクロロベンゼンの異性体)">
                <p>ベンゼン環の6つの位置を、水素（変数 <InlineMath math="h" />）か塩素（変数 <InlineMath math="c" />）で着色する。分子は空間で回転できるので、正六角形の回転6個と裏返し6個からなる群 <InlineMath math="D_6" /> で重なるものを同じとみなす。裏返しは、向かい合う頂点を通る軸のもの（型 <InlineMath math="z_1^2z_2^2" />）が3個、向かい合う辺の中点を通る軸のもの（型 <InlineMath math="z_2^3" />）が3個ある。Example 4.3-3 と合わせて、次を得る。</p>
                <BlockMath math="\begin{aligned} Z(D_6) = \frac{1}{12}\bigl(&z_1^6 + 4z_2^3 + 2z_3^2 \\ &+ 2z_6 + 3z_1^2z_2^2\bigr) \end{aligned}" />
                <p>塩素2個の異性体の個数は、<InlineMath math="p_i = h^i + c^i" /> を代入したときの <InlineMath math="h^4c^2" /> の係数である。各項からの寄与は、<InlineMath math="z_1^6" /> から <InlineMath math="\binom{6}{2} = 15" />、<InlineMath math="4z_2^3" /> から <InlineMath math="4 \cdot 3 = 12" />、<InlineMath math="3z_1^2z_2^2" /> から <InlineMath math="3 \cdot 3 = 9" />、残りから <InlineMath math="0" /> である。</p>
                <BlockMath math="\frac{1}{12}(15 + 12 + 9) = 3" />
                <p>これは、塩素の位置が隣り合う（オルト）、1つおき（メタ）、向かい合う（パラ）の3種類に対応する。</p>
            </ContentBox>

            <Figure label="Figure 4.5-2" caption="Example 4.5-5 のジクロロベンゼンの3つの異性体。左からオルト、メタ、パラ。Cl は塩素の位置">
                <Fig4_5_2 />
            </Figure>

            <p className="leading-relaxed">図の3つは、実際に沸点などの性質が異なる別の物質です。<InlineMath math="3z_1^2z_2^2" /> からの寄与9は、<InlineMath math="(h + c)^2(h^2 + c^2)^2" /> を展開したときの <InlineMath math="h^4c^2" /> の係数 <InlineMath math="3" /> に、巡回指標の係数 <InlineMath math="3" /> を掛けたものです。</p>

            <ContentBox type="remark" title="ポリアの動機">
                <p>ポリアが1937年の論文で扱ったのは、まさに化学の異性体の数え上げでした。たとえば、炭素原子 <InlineMath math="n" /> 個のアルカン（炭素と水素だけからなる、環をもたない分子）の異性体の個数は、炭素原子の並び方を表す木を数える問題になります。ケイリーは19世紀に木の数え上げをこの目的で研究しており、ポリアの理論はそれを、群と母関数を組み合わせて体系化したものです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ポリアの計数定理を、ネックレス、回転する盤と立方体、ベンゼン環の異性体に応用しました。どの問題も、群の各元が場所をどう入れ替えるかを調べて巡回指標を作り、代入するという同じ手順で解けました。これで第4章を終えます。次の章では、数え上げから離れ、「十分大きな構造には必ず秩序のある部分が現れる」ことを主張するラムゼー理論を学びます。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>長さ <InlineMath math="n" />、<InlineMath math="k" /> 色のネックレスは <InlineMath math="\displaystyle\frac{1}{n}\sum_{d \mid n}\phi(d)k^{n/d}" /> 個ある</li>
                    <li>素数の長さのネックレスの個数が整数であることから、フェルマーの小定理が従う</li>
                    <li><InlineMath math="3 \times 3" /> の盤は回転で140種類、立方体の面は10種類の2色の塗り分けがある</li>
                    <li>ジクロロベンゼンの異性体が3種類であることも、巡回指標から計算できる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
