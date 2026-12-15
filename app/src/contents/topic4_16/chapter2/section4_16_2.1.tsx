import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function QuadraticReciprocityReview() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の章では、合同式を素数の冪に分けて調べました。この章では、2次の合同式 <InlineMath math="x^2 \equiv a" /> に焦点を絞ります。素数 <InlineMath math="p" /> を法とする場合の答えは、ルジャンドル記号と平方剰余の相互法則で与えられます。これらは整数論の基礎で学ぶ内容ですが、この章の出発点になるので、使い方を中心に整理します。</p>

            <p className="leading-relaxed">相互法則は、法と数の役割を入れ替えられるという、不思議な対称性を述べています。章の後半では、この対称性を解析的な方法で証明し直し、二次体の素数の分解として意味づけます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ルジャンドル記号と基本法則</h2>

            <p className="leading-relaxed">まず記号を確認します。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (ルジャンドル記号)">
                <p><InlineMath math="p" /> を奇素数、<InlineMath math="a" /> を整数とする。<InlineMath math="p \mid a" /> のとき <InlineMath math="0" />、<InlineMath math="a" /> が法 <InlineMath math="p" /> の平方剰余のとき <InlineMath math="1" />、平方非剰余のとき <InlineMath math="-1" /> を値とする記号を<b>ルジャンドル記号</b>（Legendre symbol）といい、次のように書く。</p>
                <BlockMath math="\left( \frac{a}{p} \right)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (法7の値)">
                <p>法 <InlineMath math="7" /> の平方は <InlineMath math="1, 4, 2" /> である。よって <InlineMath math="\displaystyle \left( \frac{2}{7} \right) = 1" />、<InlineMath math="\displaystyle \left( \frac{3}{7} \right) = -1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この記号の計算規則をまとめます。いずれも整数論の基礎で証明されている内容です。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (基本法則)">
                <p><InlineMath math="p, q" /> を相異なる奇素数とする。</p>
                <p className="mt-2">(1) 次が成り立つ。</p>
                <BlockMath math="\left( \frac{ab}{p} \right) = \left( \frac{a}{p} \right) \left( \frac{b}{p} \right)" />
                <p className="mt-2">(2) 第1・第2補充法則が成り立つ。</p>
                <BlockMath math="\begin{aligned} \left( \frac{-1}{p} \right) &= (-1)^{(p-1)/2}, \\ \left( \frac{2}{p} \right) &= (-1)^{(p^2-1)/8} \end{aligned}" />
                <p className="mt-2">(3) 相互法則が成り立つ。</p>
                <BlockMath math="\left( \frac{p}{q} \right) \left( \frac{q}{p} \right) = (-1)^{\frac{p-1}{2} \cdot \frac{q-1}{2}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) と (2) の第1式は、2-7 整数論I の Corollary 7.2-1 である。(2) の第2式は、2-7 整数論I の Theorem 7.2-2 である。(3) は、2-7 整数論I の Theorem 7.3-1 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">3つの法則があれば、どんなルジャンドル記号も計算できます。分子を法で割った余りに置き換え、素因数に分け、相互法則で法を小さくしていきます。</p>

            <ContentBox type="example" title="Example 2.1-2 (記号の計算)">
                <p><InlineMath math="219 = 3 \cdot 73" /> で、<InlineMath math="383 \equiv 3 \pmod 4" /> である。相互法則から <InlineMath math="\displaystyle \left( \frac{3}{383} \right) = - \left( \frac{2}{3} \right) = 1" /> となる。<InlineMath math="73 \equiv 1 \pmod 4" /> だから <InlineMath math="\displaystyle \left( \frac{73}{383} \right) = \left( \frac{18}{73} \right) = \left( \frac{2}{73} \right) = 1" /> である。よって <InlineMath math="219" /> は法 <InlineMath math="383" /> の平方剰余である。</p>
            </ContentBox>

            <p className="leading-relaxed">この方法には、分子の素因数分解が必要だという弱点があります。次の節で、その弱点を取り除きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">相互法則の利用</h2>

            <p className="leading-relaxed">相互法則は、個々の値の計算だけでなく、「どの素数で <InlineMath math="a" /> が平方剰余になるか」という問いにも答えます。<InlineMath math="a" /> を固定して <InlineMath math="p" /> を動かすと、答えは <InlineMath math="p" /> をある数で割った余りだけで決まります。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (素数による値の分類)">
                <p><InlineMath math="p \neq 3, 5" /> を奇素数とする。</p>
                <p className="mt-2">(1) <InlineMath math="\displaystyle \left( \frac{-3}{p} \right) = 1" /> と <InlineMath math="p \equiv 1 \pmod 3" /> は同値である。</p>
                <p className="mt-2">(2) <InlineMath math="\displaystyle \left( \frac{5}{p} \right) = 1" /> と <InlineMath math="p \equiv \pm 1 \pmod 5" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 2.1-1 により</p>
                <BlockMath math="\left( \frac{-3}{p} \right) = (-1)^{\frac{p-1}{2}} \left( \frac{3}{p} \right) = \left( \frac{p}{3} \right)" />
                <p className="mt-2">である。右辺が <InlineMath math="1" /> になるのは <InlineMath math="p \equiv 1 \pmod 3" /> のときである。</p>
                <p className="mt-2">(2) <InlineMath math="5 \equiv 1 \pmod 4" /> だから <InlineMath math="\displaystyle \left( \frac{5}{p} \right) = \left( \frac{p}{5} \right)" /> であり、法 <InlineMath math="5" /> の平方剰余は <InlineMath math="\pm 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">条件が合同式で書けることは、後の節で素数の分解の法則として現れます。いくつかの素数で確かめます。</p>

            <ContentBox type="example" title="Example 2.1-3 (小さい素数での確認)">
                <p><InlineMath math="p = 7 \equiv 1 \pmod 3" /> では <InlineMath math="2^2 = 4 \equiv -3" /> である。<InlineMath math="p = 13" /> では <InlineMath math="6^2 = 36 \equiv -3" /> である。一方 <InlineMath math="p = 11 \equiv 2 \pmod 3" /> では、法 <InlineMath math="11" /> の平方は <InlineMath math="1, 4, 9, 5, 3" /> で、<InlineMath math="-3 \equiv 8" /> は現れない。</p>
            </ContentBox>

            <p className="leading-relaxed">このように、相互法則は、個々の剰余類を調べる問題を、法を固定した簡単な分類に置き換えます。</p>

            <ContentBox type="remark" title="ガウスと黄金定理">
                <p>ガウスはこの法則を「黄金定理」と呼び、生涯に8通りの証明を与えました。現在では200を超える証明が知られています。この法則を高次の冪剰余や一般の数体へ拡張する試みは、類体論という大きな理論に発展しました。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、分子の素因数分解を必要としない計算法へ進みます。法則の形はそのままで、適用できる範囲だけが広がります。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ルジャンドル記号は、乗法性、2つの補充法則、相互法則で計算できる。</li>
                    <li><InlineMath math="a" /> を固定すると、平方剰余になる素数は合同条件で分類できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
