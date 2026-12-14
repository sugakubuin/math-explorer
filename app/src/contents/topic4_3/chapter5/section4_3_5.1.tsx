import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1, Fig5_1_2 } from '../figures/Figures';

export default function WeierstrassCubicCurves() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed"><InlineMath math="\wp" /> の微分方程式は、点 <InlineMath math="(\wp(z), \wp'(z))" /> が1本の3次曲線の上にあることを示しています。本章では、この曲線の側から理論を見直します。本節では曲線を定義し、特異点をもたない条件を確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">これまでは、関数から出発して代数関係式を導きました。今度は方程式の側から出発し、その解の集合がどのような図形かを調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ワイエルシュトラス形式</h2>

            <ContentBox type="definition" title="Definition 5.1-1 (楕円曲線)">
                <p><InlineMath math="g_2, g_3 \in \mathbb{C}" /> が <InlineMath math="\Delta = g_2^3 - 27g_3^2 \ne 0" /> を満たすとする。次の方程式で定まる射影平面の曲線 <InlineMath math="E" /> を（ワイエルシュトラス形式の）<b>楕円曲線（elliptic curve）</b>という。</p>
                <BlockMath math="Y^2Z = 4X^3 - g_2XZ^2 - g_3Z^3" />
                <p><InlineMath math="Z \ne 0" /> の部分は、<InlineMath math="x = X/Z" />、<InlineMath math="y = Y/Z" /> により <InlineMath math="y^2 = 4x^3 - g_2x - g_3" /> となる。<InlineMath math="Z = 0" /> 上の点はただ1つで、<InlineMath math="O = [0:1:0]" /> と書き、<b>無限遠点</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (具体例)">
                <p><InlineMath math="y^2 = 4x^3 - 4x" /> は <InlineMath math="g_2 = 4" />、<InlineMath math="g_3 = 0" />、<InlineMath math="\Delta = 64" /> の楕円曲線である。実数の点は、<InlineMath math="-1 \le x \le 0" /> の卵形の部分と、<InlineMath math="x \ge 1" /> の枝の2つの成分からなる。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>楕円曲線 <InlineMath math="y^2=4x^3-4x" /> の実数の点。</>}>
                <Fig5_1_1 />
            </Figure>
            <p className="leading-relaxed">曲線の形を図で確かめました。実数の範囲では、根の個数によって曲線の形が変わります。</p>

            <p className="leading-relaxed">条件 <InlineMath math="\Delta \ne 0" /> の幾何学的な意味を確認します。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (非特異性)">
                <p>上の方程式で定まる射影曲線が非特異であることと、<InlineMath math="\Delta \ne 0" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(x) = 4x^3 - g_2x - g_3" /> とする。アフィン部分 <InlineMath math="y^2 - f(x) = 0" /> の特異点は、2つの偏導関数 <InlineMath math="2y" /> と <InlineMath math="-f'(x)" /> がともに <InlineMath math="0" /> となる点である。このとき <InlineMath math="f(x) = 0" /> かつ <InlineMath math="f'(x) = 0" /> だから、<InlineMath math="x" /> は <InlineMath math="f" /> の重根である。逆に重根は特異点を与える。点 <InlineMath math="O" /> では、<InlineMath math="Z" /> に関する偏導関数が <InlineMath math="Y^2 = 1 \ne 0" /> なので非特異である。<InlineMath math="f" /> が重根をもたないことは <InlineMath math="\Delta \ne 0" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">特異点がないという条件は、各点の近くが平面と同じように扱えることを保証します。条件が破れるとどうなるかも見ておきます。</p>

            <p className="leading-relaxed">非特異な射影曲線はコンパクトリーマン面になります（4-2 複素解析II の Theorem 3.2-1）。</p>

            <ContentBox type="example" title="Example 5.1-2 (特異な曲線)">
                <p><InlineMath math="y^2 = 4x^3" /> は原点に尖点をもつ。<InlineMath math="y^2 = 4(x-1)^2(x+2)" /> は <InlineMath math="g_2 = 12" />、<InlineMath math="g_3 = -8" /> で <InlineMath math="\Delta = 0" /> となり、点 <InlineMath math="(1, 0)" /> で自分自身と交わる。これらは楕円曲線ではない。</p>
            </ContentBox>

            <Figure label="Figure 5.1-2" caption={<>特異な曲線（尖点と結節点）。</>}>
                <Fig5_1_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ここまでの議論は、特定の形の方程式についてのものでした。実際に出会う3次曲線は、別の形をしていることもあります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の3次式からの変形</h2>
            <p className="leading-relaxed">方程式が別の形で与えられることもあります。簡単な座標変換で、ワイエルシュトラス形式に直せます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (標準形への変換)">
                <p>重根をもたない3次式による曲線 <InlineMath math="y^2 = x^3 + ax^2 + bx + c" /> は、1次の座標変換でワイエルシュトラス形式に移る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = X - a/3" /> とおくと2次の項が消え、<InlineMath math="y^2 = X^3 + pX + q" /> の形になる。<InlineMath math="y = Y/2" /> とすると <InlineMath math="Y^2 = 4X^3 + 4pX + 4q" /> である。<InlineMath math="g_2 = -4p" />、<InlineMath math="g_3 = -4q" /> とすればよい。座標変換は根の相異性を保つので <InlineMath math="\Delta \ne 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">重根をもたない4次式の場合も、根の1つを無限遠に送る1次分数変換で3次の形になります。</p>

            <ContentBox type="example" title="Example 5.1-3 (合同数の曲線)">
                <p><InlineMath math="y^2 = x^3 - n^2x" /> は <InlineMath math="Y = 2y" /> とすると <InlineMath math="Y^2 = 4x^3 - 4n^2x" /> となり、<InlineMath math="g_2 = 4n^2" />、<InlineMath math="g_3 = 0" /> である。<InlineMath math="n \ne 0" /> なら <InlineMath math="\Delta = 64n^6 \ne 0" /> で楕円曲線である。</p>
            </ContentBox>
            <p className="leading-relaxed">このように、見かけの異なる方程式でも、座標変換を通じて同じ理論で扱えます。以後はワイエルシュトラス形式だけを調べます。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="楕円と楕円曲線">
                <p>楕円曲線は、楕円とは別の曲線です。楕円の弧長を表す積分に現れる平方根が、この3次曲線の座標になるので、この名前がつきました。曲線としての楕円は2次曲線で種数 <InlineMath math="0" /> ですが、楕円曲線は種数 <InlineMath math="1" /> です。</p>
            </ContentBox>
            <p className="leading-relaxed">楕円曲線とは、重根のない3次式の平方根が定める曲線に、無限遠点を1つ加えたものでした。次節では、これがトーラスと同じものであることを示します。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="y^2 = 4x^3 - g_2x - g_3" />（<InlineMath math="\Delta \ne 0" />）に無限遠点を加えたものを楕円曲線という（Definition 5.1-1）。</li>
                    <li>非特異であることと <InlineMath math="\Delta \ne 0" /> は同値である（Proposition 5.1-1）。</li>
                    <li>他の3次の方程式も、座標変換でこの形になる（Proposition 5.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
