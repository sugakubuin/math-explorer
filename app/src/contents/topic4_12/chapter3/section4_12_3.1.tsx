import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PrimaryIdeals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">整数の素因数分解は、<InlineMath math="(360) = (2^3) \cap (3^2) \cap (5)" /> のように、イデアルの共通部分として書けます。右辺の各イデアルは、1 つの素数だけに関係しています。</p>

            <p className="leading-relaxed">一般の環では、元の素因数分解は成り立たないことがあります。しかしイデアルを共通部分に分ける形なら、ネーター環でいつでも可能です。素数冪にあたるイデアルが準素イデアルです。この章では、この分解を考えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">根基と準素イデアル</h2>

            <p className="leading-relaxed">まず、分解の部品がどの素イデアルに関係するかを区別する道具を用意します。整数の <InlineMath math="p^k" /> から素数 <InlineMath math="p" /> を取り出す操作にあたるのが、根基です。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (根基)">
                <p>環 <InlineMath math="A" /> のイデアル <InlineMath math="I" /> に対して、次の集合を <InlineMath math="I" /> の<b>根基（radical）</b>といい、<InlineMath math="\sqrt{I}" /> と書く。素ラジカルともいう。</p>
                <BlockMath math="\sqrt{I} = \{ x \in A \mid x^n \in I \text{ for some } n \geq 1 \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (整数環の根基)">
                <p><InlineMath math="\mathbb{Z}" /> では <InlineMath math="\sqrt{(360)} = (30)" /> である。<InlineMath math="360 = 2^3 \cdot 3^2 \cdot 5" /> の各素因子を 1 回ずつ含む元が、根基の元である。</p>
            </ContentBox>

            <p className="leading-relaxed">根基は、元の冪を使って定義しました。素イデアルの言葉でも記述できます。幾何学では、零点が同じイデアルを同じとみなすことに対応します。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (根基の記述)">
                <p><InlineMath math="\sqrt{I}" /> は、<InlineMath math="I" /> を含むすべての素イデアルの共通部分である。特に <InlineMath math="\sqrt{I}" /> はイデアルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in \sqrt{I}" /> は、<InlineMath math="x" /> の像が <InlineMath math="A/I" /> で冪零であることと同値である。Lemma 1.4-1 により、冪零元の全体は素イデアル全体の共通部分で、<InlineMath math="A/I" /> の素イデアルは <InlineMath math="I" /> を含む <InlineMath math="A" /> の素イデアルに対応する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">素数の冪 <InlineMath math="p^k" /> の特徴は、<InlineMath math="x y" /> が <InlineMath math="p^k" /> で割り切れて <InlineMath math="x" /> が割り切れないなら、<InlineMath math="y" /> の冪が割り切れることです。この性質を取り出して、素数冪の一般化を定義します。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (準素イデアル)">
                <p>イデアル <InlineMath math="\mathfrak{q} \neq A" /> が、次の条件を満たすとき、<b>準素イデアル（primary ideal）</b>という。</p>
                <BlockMath math="x y \in \mathfrak{q}, \; x \notin \mathfrak{q} \Rightarrow y \in \sqrt{\mathfrak{q}}" />
                <p className="mt-2">これは、<InlineMath math="A/\mathfrak{q}" /> の零因子がすべて冪零であることと同じである。<InlineMath math="\mathfrak{p} = \sqrt{\mathfrak{q}}" /> のとき、<InlineMath math="\mathfrak{q}" /> は <b><InlineMath math="\mathfrak{p}" /> 準素</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (準素イデアルの例)">
                <p>(1) <InlineMath math="\mathbb{Z}" /> の準素イデアルは、<InlineMath math="(0)" /> と素数冪 <InlineMath math="(p^n)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="k[x, y]" /> の <InlineMath math="(x, y^2)" /> は、剰余環が <InlineMath math="k[y]/(y^2)" /> で零因子が冪零なので、<InlineMath math="(x, y)" /> 準素である。素数冪の形ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">準素イデアルが「1 つの素数に関係する」ことは、根基が素イデアルになることに現れます。この素イデアルが、部品の分類の目印になります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (根基は素イデアル)">
                <p><InlineMath math="\mathfrak{q}" /> が準素イデアルならば、<InlineMath math="\sqrt{\mathfrak{q}}" /> は素イデアルで、<InlineMath math="\mathfrak{q}" /> を含む素イデアルのうち最小のものである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x y \in \sqrt{\mathfrak{q}}" /> とすると <InlineMath math="x^n y^n \in \mathfrak{q}" /> である。<InlineMath math="x^n \notin \mathfrak{q}" /> なら <InlineMath math="y^n \in \sqrt{\mathfrak{q}}" /> なので、<InlineMath math="x" /> か <InlineMath math="y" /> が <InlineMath math="\sqrt{\mathfrak{q}}" /> に入る。最小性は、<InlineMath math="\mathfrak{q}" /> を含む素イデアルが <InlineMath math="\sqrt{\mathfrak{q}}" /> を含むことによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">では、根基が素イデアルなら準素でしょうか。一般にはそうではありません。ただし、根基が極大イデアルなら準素です。極大性がどこで使われるかに注目してください。</p>

            <ContentBox type="proposition" title="Proposition 3.1-3 (根基が極大の場合)">
                <p><InlineMath math="\sqrt{I} = \mathfrak{m}" /> が極大イデアルならば、<InlineMath math="I" /> は <InlineMath math="\mathfrak{m}" /> 準素である。特に、<InlineMath math="\mathfrak{m}^n" /> は <InlineMath math="\mathfrak{m}" /> 準素である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I" /> を含む素イデアルは <InlineMath math="\mathfrak{m}" /> を含むので <InlineMath math="\mathfrak{m}" /> に限る。よって <InlineMath math="A/I" /> は、冪零な極大イデアル <InlineMath math="\mathfrak{m}/I" /> をもつ局所環で、各元は単元か冪零である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">整数と違うもう 1 つの点は、素イデアルの冪が準素とは限らないことです。素数の冪という直観は、そのままは通用しません。</p>

            <ContentBox type="example" title="Example 3.1-3 (準素でない素イデアルの冪)">
                <p><InlineMath math="A = k[x, y, z]/(x y - z^2)" />、<InlineMath math="\mathfrak{p} = (x, z)" /> とする。<InlineMath math="A/\mathfrak{p} \cong k[y]" /> なので <InlineMath math="\mathfrak{p}" /> は素イデアルである。<InlineMath math="x y = z^2 \in \mathfrak{p}^2" /> だが、<InlineMath math="x \notin \mathfrak{p}^2" /> で、<InlineMath math="y" /> のどの冪も <InlineMath math="\mathfrak{p}" /> に入らない。よって <InlineMath math="\mathfrak{p}^2" /> は準素でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素イデアル回避と商イデアル</h2>

            <p className="leading-relaxed">分解の理論で使う 2 つの補題を示します。イデアル <InlineMath math="\mathfrak{q}" /> と元 <InlineMath math="x" /> に対して、<InlineMath math="(\mathfrak{q} : x) = \{ y \mid x y \in \mathfrak{q} \}" /> を商イデアルといいます。これは「<InlineMath math="x" /> を掛けると <InlineMath math="\mathfrak{q}" /> に入るもの」を集めたものです。</p>

            <ContentBox type="lemma" title="Lemma 3.1-1 (商イデアル)">
                <p><InlineMath math="\mathfrak{q}" /> を <InlineMath math="\mathfrak{p}" /> 準素イデアル、<InlineMath math="x \in A" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="x \in \mathfrak{q}" /> なら <InlineMath math="(\mathfrak{q} : x) = A" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="x \notin \mathfrak{q}" /> なら <InlineMath math="(\mathfrak{q} : x)" /> は <InlineMath math="\mathfrak{p}" /> 準素である。</p>
                <p className="mt-2">(3) <InlineMath math="x \notin \mathfrak{p}" /> なら <InlineMath math="(\mathfrak{q} : x) = \mathfrak{q}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は明らかで、(3) は <InlineMath math="x y \in \mathfrak{q}" /> かつ <InlineMath math="x \notin \mathfrak{p}" /> なら <InlineMath math="y \in \mathfrak{q}" /> であることによる。</p>
                <p className="mt-2">(2) <InlineMath math="x \notin \mathfrak{q}" /> なので <InlineMath math="(\mathfrak{q} : x)" /> の元は <InlineMath math="\mathfrak{p}" /> に入り、<InlineMath math="\mathfrak{q} \subset (\mathfrak{q} : x) \subset \mathfrak{p}" /> から根基は <InlineMath math="\mathfrak{p}" /> である。<InlineMath math="y z \in (\mathfrak{q} : x)" /> で <InlineMath math="y \notin \mathfrak{p}" /> なら、<InlineMath math="(x z) y \in \mathfrak{q}" /> より <InlineMath math="x z \in \mathfrak{q}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の補題は、有限個の素イデアルの和集合に入るイデアルは、そのうちの 1 つに入る、というものです。和集合についての単純な主張ですが、可換環論の至るところで使います。</p>

            <ContentBox type="lemma" title="Lemma 3.1-2 (素イデアル回避)">
                <p><InlineMath math="\mathfrak{p}_1, \ldots, \mathfrak{p}_n" /> を素イデアル、<InlineMath math="I" /> をイデアルとする。<InlineMath math="I \subset \mathfrak{p}_1 \cup \cdots \cup \mathfrak{p}_n" /> ならば、ある <InlineMath math="i" /> で <InlineMath math="I \subset \mathfrak{p}_i" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要な個数 <InlineMath math="n" /> が最小で <InlineMath math="n \geq 2" /> とする。最小性から、各 <InlineMath math="i" /> に対して <InlineMath math="x_i \in I" /> で、<InlineMath math="\mathfrak{p}_j" />（<InlineMath math="j \neq i" />）に入らないものがあり、<InlineMath math="x_i \in \mathfrak{p}_i" /> である。<InlineMath math="y = x_1 x_2 \cdots x_{n-1} + x_n" /> は <InlineMath math="I" /> の元だが、<InlineMath math="i < n" /> なら第 1 項だけが <InlineMath math="\mathfrak{p}_i" /> に入り、<InlineMath math="\mathfrak{p}_n" /> には第 2 項だけが入る。よってどの <InlineMath math="\mathfrak{p}_i" /> にも入らず矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">準素イデアルは、幾何学では「厚みをもつ既約な部分」を表します。根基が図形そのものを、残りの情報が厚みを記録しています。</p>

            <ContentBox type="remark" title="幾何学的な意味">
                <p>座標環のイデアルの根基は、その零点の集合を定めます。同じ零点をもつイデアルでも、準素イデアルには「どの向きに何重か」という情報が含まれます。<InlineMath math="(x, y^2)" /> は、原点で <InlineMath math="y" /> 方向に 2 重の点を表します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、根基と準素イデアルを導入しました。次の節では、ネーター環のすべてのイデアルが準素イデアルに分解できることを示します。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\sqrt{I}" /> は、<InlineMath math="I" /> を含む素イデアルの共通部分である。</li>
                    <li>準素イデアルの根基は素イデアルで、根基が極大なら準素である。</li>
                    <li>素イデアルの冪は、準素とは限らない。</li>
                    <li>素イデアル回避は、後の章でも使う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
