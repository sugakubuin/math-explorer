import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_4_1 } from '../figures/Figures';

export default function Outlook() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでの理論は、代数閉体上の「点の集合」としての多様体を扱いました。この枠組みは強力ですが、限界もあります。重なった交点の情報は点の集合には残りませんし、整数を係数とする方程式の解は、代数閉体の点だけを見ていては扱えません。</p>

            <p className="leading-relaxed">現代の代数幾何は、環のほうを出発点にして、この枠組みを大きく広げます。この節では、その出発点を簡単に紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スペクトル</h2>

            <p className="leading-relaxed">多様体の点は座標環の極大イデアルに対応しました（Theorem 1.3-1）。環準同型で引き戻すと、素イデアルは素イデアルになりますが、極大イデアルは極大とは限りません。すべての環を対等に扱うには、素イデアルを点とするのが自然です。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (スペクトル)">
                <p>可換環 <InlineMath math="A" /> の素イデアル全体を <InlineMath math="\mathrm{Spec} \, A" /> と書く。<InlineMath math="V(I) = \{ \mathfrak{p} \mid I \subset \mathfrak{p} \}" /> を閉集合とする位相を入れる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (直線のスペクトル)">
                <p><InlineMath math="\mathrm{Spec} \, k[x]" /> の点は、極大イデアル <InlineMath math="(x - a)" />（閉点）と <InlineMath math="0" /> である。<InlineMath math="0" /> の閉包は全体で、<b>生成点</b>という。</p>
            </ContentBox>

            <p className="leading-relaxed">新しい空間は、元の多様体を閉点として含み、さらに次元が <InlineMath math="1" /> 以上の既約な閉部分集合 1 つごとに点を 1 つ付け加えたものになっています。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (閉点と多様体の点)">
                <p>アフィン代数的集合 <InlineMath math="X" /> に対して、<InlineMath math="\mathrm{Spec} \, k[X]" /> の閉点は <InlineMath math="X" /> の点に、素イデアルは <InlineMath math="X" /> の既約な閉部分集合に対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉点は極大イデアルで、Theorem 1.3-1 により点に対応する。素イデアル <InlineMath math="\mathfrak{p}" /> は、Theorem 2.3-1 と Theorem 1.1-1 により、既約な閉部分集合 <InlineMath math="V(\mathfrak{p})" /> に対応する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">重複と開集合</h2>

            <p className="leading-relaxed">点の集合が同じでも、環が違えば区別する、というのがスキームの考え方です。第5章の交点数は、この区別を数値にしたものでした。</p>

            <ContentBox type="example" title="Example 6.4-2 (重複を記憶する交点)">
                <p><InlineMath math="y = x^2" /> と <InlineMath math="y = 0" /> の交わりは、多様体としては原点の <InlineMath math="1" /> 点です。環 <InlineMath math="k[x, y]/(y - x^2, y) \cong k[x]/(x^2)" /> は、交点数 <InlineMath math="2" /> を冪零元として記憶します。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>直線を <InlineMath math="y = 0" /> に近づけると 2 交点は原点に重なり、<InlineMath math="k[x]/(x^2)" /> はその重複を記憶する。</>}>
                <Fig6_4_1 />
            </Figure>

            <p className="leading-relaxed">もう 1 つの限界は、多様体を座標環だけで表せるのはアフィンの場合に限ることです。多様体の開集合は、アフィンでないことがあります。第2章の計算を使って証明します。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (穴あき平面)">
                <p><InlineMath math="U = \mathbb{A}^2 \setminus \{ 0 \}" /> の正則関数は <InlineMath math="k[x, y]" /> に一致する。また <InlineMath math="U" /> はアフィン多様体でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U = D(x) \cup D(y)" /> である。<InlineMath math="f" /> は <InlineMath math="D(x)" /> で <InlineMath math="g/x^a" />、<InlineMath math="D(y)" /> で <InlineMath math="h/y^b" />（Theorem 2.3-2）で、<InlineMath math="D(x y)" /> で一致するので <InlineMath math="g y^b = h x^a" /> である。一意分解により <InlineMath math="x^a" /> は <InlineMath math="g" /> を割るので、<InlineMath math="f" /> は多項式である。</p>
                <p className="mt-2"><InlineMath math="U" /> がアフィンなら、包含 <InlineMath math="U \to \mathbb{A}^2" /> は座標環の同型を引き起こすので、同型である（Theorem 1.4-1）。しかし全射でないので、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この例では、全体の関数環を見ただけでは、穴があることがわかりません。開集合ごとの関数環をすべて記録しておく必要があります。この記録の仕組みが層です。</p>

            <ContentBox type="example" title="Example 6.4-3 (層への展望)">
                <p>開集合 <InlineMath math="U" /> ごとに正則関数の環 <InlineMath math="\mathcal{O}(U)" /> を対応させると、制限と貼り合わせの性質をもちます。これが層で、スキームは局所的に <InlineMath math="\mathrm{Spec}" /> である環の層つき空間です。</p>
            </ContentBox>

            <p className="leading-relaxed">ここから先には、多くの話題が広がっています。学習の道しるべとして、いくつか挙げておきます。</p>

            <ContentBox type="remark" title="さらに学ぶ内容">
                <p>スキーム理論では、代数閉体でない体や整数環上の多様体も扱えます。層のコホモロジーを使うと、リーマン＝ロッホの定理は高次元へ一般化されます。</p>
            </ContentBox>

            <p className="leading-relaxed">この科目では、方程式と環の対応から始めて、射影多様体、特異点、曲線、完備性までを学びました。ここで得た直観は、スキームの理論を学ぶときの土台になります。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{Spec} \, A" /> は素イデアル全体の空間で、閉点が多様体の点に対応する。</li>
                    <li>冪零元をもつ環は、重複の情報を記憶する。</li>
                    <li>原点を除いた平面はアフィンでなく、層の考え方が必要になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
