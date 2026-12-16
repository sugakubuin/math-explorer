import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function CompleteVarieties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第3章と第5章で、射影多様体では大域的な正則関数が定数しかないことなど、「端がない」性質が現れました。アフィン多様体では点が無限遠に逃げられますが、射影多様体では逃げ先がすでに含まれています。</p>

            <p className="leading-relaxed">位相空間論では、この性質はコンパクト性でした。しかしザリスキー位相ではアフィン多様体もコンパクトになるので、区別に使えません。そこで、射影による像が必ず閉じる、という形で定式化します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完備多様体</h2>

            <ContentBox type="definition" title="Definition 6.1-1 (完備多様体)">
                <p>準射影多様体 <InlineMath math="X" /> が、任意の準射影多様体 <InlineMath math="Y" /> に対して射影 <InlineMath math="X \times Y \to Y" /> が閉写像となるとき、<b>完備</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (1 点と直線)">
                <p><InlineMath math="1" /> 点は完備である。<InlineMath math="\mathbb{A}^1" /> は完備でない。閉集合 <InlineMath math="V(x y - 1) \subset \mathbb{A}^1 \times \mathbb{A}^1" /> の <InlineMath math="y" /> 軸への像は <InlineMath math="\mathbb{A}^1 \setminus \{ 0 \}" /> で、閉でないからである。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>双曲線 <InlineMath math="xy = 1" /> の <InlineMath math="y" /> 軸への射影は、原点を像に含まない。</>}>
                <Fig6_1_1 />
            </Figure>

            <p className="leading-relaxed">図のように、双曲線の一端は <InlineMath math="y" /> が <InlineMath math="0" /> に近づくと無限遠に逃げていきます。そのため、像の端の点に対応する点が存在せず、像が閉じません。完備性は、このような逃げ道がないことを要求する条件です。</p>

            <p className="leading-relaxed">定義はあらゆる <InlineMath math="Y" /> についての条件なので、直接確かめるのは大変です。幸い、完備性はいくつかの基本的な操作で受け継がれます。閉部分多様体、像、直積がそうです。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (完備性の遺伝)">
                <p><InlineMath math="X" /> を完備とする。</p>
                <p className="mt-2">(1) <InlineMath math="X" /> の閉部分集合は完備である。</p>
                <p className="mt-2">(2) 射 <InlineMath math="f : X \to Y" /> の像 <InlineMath math="f(X)" /> は閉で、完備である。</p>
                <p className="mt-2">(3) 完備な <InlineMath math="X'" /> との直積 <InlineMath math="X \times X'" /> は完備である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="Z \subset X" /> が閉なら、<InlineMath math="Z \times T" /> は <InlineMath math="X \times T" /> で閉なので、その閉集合の <InlineMath math="T" /> への像は閉である。</p>
                <p className="mt-2">(2) グラフ <InlineMath math="\{ (x, y) \mid f(x) = y \}" /> は、対角線の <InlineMath math="f \times \mathrm{id}" /> による逆像なので閉である（Corollary 3.5-1）。その <InlineMath math="Y" /> への射影が <InlineMath math="f(X)" /> なので、閉である。<InlineMath math="f(X) \times T" /> の閉集合 <InlineMath math="W" /> の <InlineMath math="T" /> への像は、<InlineMath math="W" /> の <InlineMath math="f \times \mathrm{id}" /> による逆像の像に等しく、閉である。</p>
                <p className="mt-2">(3) <InlineMath math="X \times X' \times T \to X' \times T \to T" /> は閉写像の合成である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則関数の制約</h2>

            <p className="leading-relaxed">像が必ず閉じるという性質を、関数に対して使ってみます。正則関数は直線への写像なので、像の形が強く制限されます。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (完備多様体上の正則関数)">
                <p>既約な完備多様体上の正則関数は、定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f : X \to \mathbb{A}^1 \subset \mathbb{P}^1" /> を考える。像は Proposition 6.1-1 により <InlineMath math="\mathbb{P}^1" /> の既約な閉集合で、<InlineMath math="\infty" /> を含まない。<InlineMath math="\mathbb{P}^1" /> の閉既約集合は、<InlineMath math="1" /> 点か全体なので、像は <InlineMath math="1" /> 点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">複素解析では、コンパクトな複素多様体の上の正則関数は定数でした。代数幾何でも同じことが成り立ちました。そのため、座標関数という豊富な関数をもつアフィン多様体とは、ほとんど両立しません。</p>

            <ContentBox type="corollary" title="Corollary 6.1-1 (アフィンかつ完備)">
                <p>既約なアフィン多様体が完備ならば、<InlineMath math="1" /> 点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>座標関数は正則なので、Theorem 6.1-1 により定数である。よって <InlineMath math="X" /> は <InlineMath math="1" /> 点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">アフィンと完備という 2 つの性質は、正反対といえます。この系を使うと、完備な多様体からアフィン多様体への射の様子がわかります。</p>

            <ContentBox type="example" title="Example 6.1-2 (アフィンへの射)">
                <p>既約な完備多様体 <InlineMath math="X" /> からアフィン多様体への射は、定数である。各座標が定数になるからである。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの性質は、位相空間論でコンパクト空間について成り立つ性質とよく似ています。この対応関係について補足します。</p>

            <ContentBox type="remark" title="コンパクト性との対応">
                <p>基礎体が複素数体のとき、多様体が完備であることは、古典位相でコンパクトであることと同値であることが知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、完備性を定義し、基本的な性質を調べました。ただし、完備な多様体の例はまだ 1 点しかありません。次の節で、射影多様体が完備であることを示します。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>完備多様体は、任意の <InlineMath math="Y" /> への射影が閉写像となる多様体である。</li>
                    <li>閉部分集合、像、直積は完備性を保つ。</li>
                    <li>既約な完備多様体の正則関数は定数で、アフィンかつ完備なら 1 点である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
