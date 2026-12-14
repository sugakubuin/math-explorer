import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function ProjectiveCompleteness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">射影多様体が完備であることは、代数幾何の基本定理の 1 つです。内容は「変数の消去」です。連立方程式に未知数とパラメータがあるとき、解が存在するためのパラメータの条件が、また多項式の方程式で表せる、ということです。</p>

            <p className="leading-relaxed">一般にはこれは成り立ちません。未知数が射影空間の座標であることが、本質的に効きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">消去定理</h2>

            <p className="leading-relaxed">証明の準備として、直積の閉集合がどんな式で定まるかを確かめます。第3章では直積をセグレ埋め込みで定義したので、その座標で書かれた式を、元の変数の式に直します。</p>

            <ContentBox type="lemma" title="Lemma 6.2-1 (直積の閉集合)">
                <p><InlineMath math="\mathbb{P}^n \times \mathbb{A}^m" /> の閉集合は、<InlineMath math="x = (x_0, \ldots, x_n)" /> について斉次な多項式 <InlineMath math="f_i(x, y)" /> の共通零点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{A}^m \subset \mathbb{P}^m" /> の <InlineMath math="y_0 = 1" /> の部分とみる。セグレ埋め込みの像の閉集合は、<InlineMath math="z_{ij} = x_i y_j" /> の斉次式の零点なので、<InlineMath math="x" /> と <InlineMath math="y" /> に同じ次数をもつ双斉次式の零点である（Theorem 3.5-1）。<InlineMath math="y_0 = 1" /> とおくと、<InlineMath math="x" /> について斉次な式になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="x" /> について斉次、<InlineMath math="y" /> については自由な多項式で書けることがわかりました。この記述を使って、射影の像が閉であることを示します。</p>

            <p className="leading-relaxed">考え方は次のとおりです。ある <InlineMath math="y_0" /> で解がないなら、射影零点定理により、高い次数の単項式がすべて方程式から作れます。この状況が <InlineMath math="y_0" /> の近くでも保たれることを、行列式の方法で示します。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (消去定理)">
                <p>射影 <InlineMath math="\pi : \mathbb{P}^n \times \mathbb{A}^m \to \mathbb{A}^m" /> は閉写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉集合 <InlineMath math="Z = V(f_1, \ldots, f_r)" /> の像にない点 <InlineMath math="y_0" /> をとる。<InlineMath math="S = k[y][x]" />、<InlineMath math="M = S/(f_1, \ldots, f_r)" /> とし、<InlineMath math="x" /> について次数 <InlineMath math="N" /> の部分 <InlineMath math="M_N" /> は有限生成 <InlineMath math="k[y]" /> 加群である。</p>
                <p className="mt-2"><InlineMath math="f_i(x, y_0)" /> は共通零点をもたないので、射影零点定理（Theorem 3.2-1）より、ある <InlineMath math="N" /> で <InlineMath math="x" /> の次数 <InlineMath math="N" /> の単項式はすべて <InlineMath math="(f_i(x, y_0))" /> に入る。すなわち <InlineMath math="M_N = \mathfrak{m} M_N" />（<InlineMath math="\mathfrak{m}" /> は <InlineMath math="y_0" /> の極大イデアル）である。</p>
                <p className="mt-2">行列式の方法（4-12 可換環論 の Lemma 2.1-1）により、<InlineMath math="g \in 1 + \mathfrak{m}" /> で <InlineMath math="g M_N = 0" /> となるものがある。<InlineMath math="g(y_0) = 1 \neq 0" /> である。<InlineMath math="g(y) \neq 0" /> の点では、次数 <InlineMath math="N" /> の単項式がすべて <InlineMath math="f_i(x, y)" /> の生成するイデアルに入るので、共通零点がない。よって <InlineMath math="D(g)" /> は像と交わらず、像は閉である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は像の方程式の存在を述べるだけで、求め方は教えてくれません。簡単な場合には、直接解いて確かめられます。</p>

            <ContentBox type="example" title="Example 6.2-1 (消去の例)">
                <p><InlineMath math="\mathbb{P}^1 \times \mathbb{A}^1" /> の <InlineMath math="Z = V(x_0 - y x_1, x_0^2 - x_1^2)" /> では、共通零点をもつのは <InlineMath math="y^2 = 1" /> のときだけである。像 <InlineMath math="\{ \pm 1 \}" /> は閉である。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<><InlineMath math="Z" /> は直線 <InlineMath math="t = y" /> と <InlineMath math="t = \pm 1" /> の交点の 2 点で、像は <InlineMath math="y = \pm 1" /> である（<InlineMath math="t = x_0/x_1" />、無限遠は図の外）。</>}>
                <Fig6_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影多様体の完備性</h2>

            <p className="leading-relaxed">消去定理は、直積 <InlineMath math="\mathbb{P}^n \times \mathbb{A}^m" /> から射影空間の成分を忘れる射影が、閉写像であることを述べています。完備性の定義はあらゆる多様体についての条件でしたが、閉であることは局所的な性質なので、アフィンの場合で足ります。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (射影多様体の完備性)">
                <p>射影多様体は完備である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X \subset \mathbb{P}^n" /> は閉なので、<InlineMath math="\mathbb{P}^n" /> が完備であることを示せばよい（Proposition 6.1-1）。任意の準射影多様体 <InlineMath math="T" /> はアフィン開集合で覆われ（Theorem 3.3-1）、閉性は局所的な性質である。アフィンな <InlineMath math="T" /> は <InlineMath math="\mathbb{A}^m" /> の閉部分集合なので、Theorem 6.2-1 より <InlineMath math="\mathbb{P}^n \times T \to T" /> は閉写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">完備性の一般論と合わせると、射影多様体からの射の像はいつも閉じ、大域的な正則関数は定数になります。第1章で見た、像が閉でも開でもないような現象は起こりません。</p>

            <ContentBox type="theorem" title="Corollary 6.2-1 (射影多様体の像と関数)">
                <p>(1) 射影多様体からの射の像は閉集合である。</p>
                <p className="mt-2">(2) 既約な射影多様体の正則関数は定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.2-2 と Proposition 6.1-1、Theorem 6.1-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これらは、個別に方程式を調べなくても、一般論だけから結論できるところに価値があります。2 つ挙げます。</p>

            <ContentBox type="example" title="Example 6.2-2 (埋め込みの像)">
                <p>セグレ埋め込みやヴェロネーゼ埋め込みの像が閉集合であることは、完備性からも直ちにわかります。</p>
            </ContentBox>

            <p className="leading-relaxed">消去定理は、高校で学ぶ「2 つの方程式から <InlineMath math="x" /> を消去する」操作の、幾何的な一般化です。計算の道具との関係を補足します。</p>

            <ContentBox type="remark" title="消去と終結式">
                <p><InlineMath math="2" /> つの斉次多項式が共通零点をもつ係数の条件は、終結式という <InlineMath math="1" /> つの多項式で表せます。消去定理は、その一般化です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、消去定理から射影多様体の完備性を示しました。次の節では、完備性を 1 つの多様体の性質から、射の性質へと一般化します。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathbb{P}^n \times \mathbb{A}^m \to \mathbb{A}^m" /> は閉写像である（消去定理）。</li>
                    <li>射影多様体は完備である。</li>
                    <li>射影多様体からの射の像は閉で、既約なら正則関数は定数である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
