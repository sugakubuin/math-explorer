import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_6_1, Fig1_6_2 } from '../figures/Figures';

export default function LinesAndPlanes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">本節では、ベクトルを使って直線と平面を表します。直線は「1点と方向」で、平面は「1点と垂直な方向」で決まります。内積と外積が、そのまま方程式になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直線のベクトル方程式</h2>
            <p className="leading-relaxed">直線は、出発点から一定の方向へ進んでできる点の集まりです。この素朴な見方を式にします。</p>

            <p className="leading-relaxed">通る点の位置ベクトルを <InlineMath math="\mathbf{p}" />、進む向きを <InlineMath math="\mathbf{d}" /> とします。パラメータ <InlineMath math="t" /> の値を1つ決めるごとに直線上の点が1つ定まり、<InlineMath math="t" /> をすべての実数にわたって動かすと直線全体が描かれます。</p>

            <ContentBox type="definition" title="Definition 1.6-1 (直線のベクトル方程式)">
                <p>点の位置ベクトル <InlineMath math="\mathbf{p}" /> と <InlineMath math="\mathbf{0}" /> でないベクトル <InlineMath math="\mathbf{d}" /> に対し、次の式で表される点 <InlineMath math="\mathbf{x}" /> の全体を、<InlineMath math="\mathbf{p}" /> を通り<b>方向ベクトル（direction vector）</b> <InlineMath math="\mathbf{d}" /> をもつ<b>直線</b>という。この表示を<b>ベクトル方程式（パラメータ表示）</b>という。</p>
                <BlockMath math="\mathbf{x} = \mathbf{p} + t \mathbf{d} \qquad (t \in \mathbb{R})" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.6-1 (2点を通る直線)">
                <p><InlineMath math="P(1, 2, 0)" /> と <InlineMath math="Q(3, 1, 4)" /> を通る直線は、<InlineMath math="\mathbf{d} = (2, -1, 4)" /> を方向ベクトルとして <InlineMath math="\mathbf{x} = (1 + 2t,\; 2 - t,\; 4t)" /> と表せる。成分から <InlineMath math="t" /> を消去すると、次の形になる。</p>
                <BlockMath math="\frac{x - 1}{2} = \frac{y - 2}{-1} = \frac{z}{4}" />
            </ContentBox>

            <Figure label="Figure 1.6-1" caption={<>2点 <InlineMath math="P(1,2,0)" />、<InlineMath math="Q(3,1,4)" /> を通る直線。<InlineMath math="P" /> から方向ベクトル <InlineMath math="\mathbf{d}=(2,-1,4)" /> の <InlineMath math="t" /> 倍だけ進んだ位置に、直線上の点がある。</>}>
                <Fig1_6_1 />
            </Figure>
            <p className="leading-relaxed">この最後の形は、方向ベクトルの成分がどれも <InlineMath math="0" /> でないときに使えます。空間では、直線は1本の1次方程式では表せないことに注意してください。1次方程式が1本だけなら、それは平面を表します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平面の方程式</h2>
            <p className="leading-relaxed">平面の傾きは、平面に垂直なベクトル1本で指定できます。</p>

            <p className="leading-relaxed">平面上の点 <InlineMath math="\mathbf{x}" /> は、基準の点 <InlineMath math="\mathbf{p}" /> からの変位 <InlineMath math="\mathbf{x} - \mathbf{p}" /> が法線ベクトルと直交する、という条件で特徴づけられます。直交は内積が <InlineMath math="0" /> になることでしたから、平面は1本の式で表せます。</p>

            <ContentBox type="definition" title="Definition 1.6-2 (平面の方程式と法線ベクトル)">
                <p><InlineMath math="\mathbf{n} \neq \mathbf{0}" /> を <InlineMath math="\mathbb{R}^3" /> のベクトルとする。点 <InlineMath math="\mathbf{p}" /> を通り <InlineMath math="\mathbf{n}" /> に垂直な<b>平面</b>は、次を満たす点 <InlineMath math="\mathbf{x}" /> の全体である。</p>
                <BlockMath math="\mathbf{n} \cdot (\mathbf{x} - \mathbf{p}) = 0" />
                <p><InlineMath math="\mathbf{n}" /> をこの平面の<b>法線ベクトル（normal vector）</b>という。<InlineMath math="\mathbf{n} = (a, b, c)" /> と書けば、方程式は <InlineMath math="ax + by + cz = d" /> の形になる。ここで <InlineMath math="d = \mathbf{n} \cdot \mathbf{p}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.6-2 (3点を通る平面)">
                <p><InlineMath math="A(1, 0, 0)" />、<InlineMath math="B(0, 2, 0)" />、<InlineMath math="C(0, 0, 3)" /> を通る平面を求める。<InlineMath math="\overrightarrow{AB} = (-1, 2, 0)" />、<InlineMath math="\overrightarrow{AC} = (-1, 0, 3)" /> の外積は <InlineMath math="(6, 3, 2)" /> である。Proposition 1.5-1 (3) により、これは法線ベクトルである。よって平面の方程式は次のようになる。</p>
                <BlockMath math="6x + 3y + 2z = 6" />
            </ContentBox>
            <p className="leading-relaxed">3点が一直線上にないことは、外積が <InlineMath math="\mathbf{0}" /> でないことに対応します。また、<InlineMath math="\mathbb{R}^2" /> の直線 <InlineMath math="ax + by = d" /> も、<InlineMath math="(a, b)" /> を法線ベクトルとする同じ形の方程式です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">点と平面の距離</h2>
            <p className="leading-relaxed">法線ベクトルを使うと、点から平面までの最短距離が、垂線を引かなくても計算できます。</p>

            <ContentBox type="theorem" title="Theorem 1.6-1 (点と平面の距離)">
                <p>平面 <InlineMath math="\mathbf{n} \cdot \mathbf{x} = d" />（<InlineMath math="\mathbf{n} \neq \mathbf{0}" />）と点 <InlineMath math="\mathbf{q}" /> の距離、すなわち <InlineMath math="\mathbf{q}" /> と平面上の点との距離の最小値は、次で与えられる。</p>
                <BlockMath math="\frac{|\mathbf{n} \cdot \mathbf{q} - d|}{\|\mathbf{n}\|}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s = (\mathbf{n} \cdot \mathbf{q} - d) / \|\mathbf{n}\|^2" /> とおき、<InlineMath math="\mathbf{h} = \mathbf{q} - s \mathbf{n}" /> とする。<InlineMath math="\mathbf{n} \cdot \mathbf{h} = \mathbf{n} \cdot \mathbf{q} - s \|\mathbf{n}\|^2 = d" /> なので、<InlineMath math="\mathbf{h}" /> は平面上にある。</p>
                <p>平面上の任意の点 <InlineMath math="\mathbf{x}" /> について、<InlineMath math="\mathbf{n} \cdot (\mathbf{h} - \mathbf{x}) = d - d = 0" /> である。<InlineMath math="\mathbf{q} - \mathbf{x} = s \mathbf{n} + (\mathbf{h} - \mathbf{x})" /> の2つの項は直交するので、次が成り立つ。</p>
                <BlockMath math="\|\mathbf{q} - \mathbf{x}\|^2 = s^2 \|\mathbf{n}\|^2 + \|\mathbf{h} - \mathbf{x}\|^2" />
                <p>右辺は <InlineMath math="\mathbf{x} = \mathbf{h}" /> のとき最小になる。最小値の平方根は <InlineMath math="|s| \|\mathbf{n}\|" /> であり、主張の式に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.6-2" caption={<>点と平面の距離。平面上の点 <InlineMath math="\mathrm{A}" /> から <InlineMath math="\mathrm{P}" /> へのベクトルを、法線ベクトル <InlineMath math="\mathbf{n}" /> の方向へ射影した長さが、距離 <InlineMath math="d" /> である。</>}>
                <Fig1_6_2 />
            </Figure>

            <p className="leading-relaxed">具体的な点と平面で、距離を計算します。</p>
            <p className="leading-relaxed">証明に現れた点 <InlineMath math="\mathbf{h}" /> は、<InlineMath math="\mathbf{q}" /> から平面に下ろした垂線の足です。</p>

            <ContentBox type="example" title="Example 1.6-3 (距離と垂線の足)">
                <p>平面 <InlineMath math="6x + 3y + 2z = 6" /> と原点を考える。<InlineMath math="\|\mathbf{n}\| = \sqrt{36 + 9 + 4} = 7" /> なので、距離は <InlineMath math="6/7" /> である。<InlineMath math="s = -6/49" /> より、垂線の足は <InlineMath math="(36/49, 18/49, 12/49)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここまでの結果は、方程式を解く話ともつながります。</p>

            <ContentBox type="remark" title="連立1次方程式との関係">
                <p>空間の1次方程式は1枚の平面を表します。したがって、3元の連立1次方程式を解くことは、何枚かの平面の共通部分を求めることです。共通部分が1点になるか、直線になるか、空になるかは、Chapter 3 で学ぶ解の個数の分類に対応します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <p className="leading-relaxed">直線はパラメータを使う形で、平面は1本の方程式で表すと扱いやすいことがわかりました。パラメータ表示は図形の点を作り出すのに向き、方程式は与えられた点が図形上にあるかを調べるのに向いています。この2つの見方は、連立1次方程式の解集合を記述するときにも現れます。</p>

            <ContentBox type="note" title="§1.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>直線は <InlineMath math="\mathbf{x} = \mathbf{p} + t \mathbf{d}" /> と表せる。</li>
                    <li>平面は、1点と法線ベクトルを使って <InlineMath math="\mathbf{n} \cdot (\mathbf{x} - \mathbf{p}) = 0" /> と表せる。</li>
                    <li>3点を通る平面の法線ベクトルは、外積で求まる。</li>
                    <li>点と平面の距離は <InlineMath math="|\mathbf{n} \cdot \mathbf{q} - d| / \|\mathbf{n}\|" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
