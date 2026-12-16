import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LaskerNoether() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ネーター環では、どのイデアルも有限個の準素イデアルの共通部分に書けます。これがラスカー＝ネーターの定理です。</p>

            <p className="leading-relaxed">証明は、整数の素因数分解の存在と同じ考えです。分解できるだけ分解していくと、昇鎖条件があるので、この素朴な方法は必ず終わります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">既約イデアル</h2>

            <p className="leading-relaxed">分解できないイデアルを定義します。素数が 2 つの小さい数の積に書けないのに対応して、2 つのより大きいイデアルの共通部分に書けないイデアルです。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (既約イデアル)">
                <p>イデアル <InlineMath math="I \neq A" /> が、<InlineMath math="I = J \cap K" />（<InlineMath math="J" />、<InlineMath math="K" /> はイデアル）ならば <InlineMath math="I = J" /> または <InlineMath math="I = K" /> となるとき、<InlineMath math="I" /> を<b>既約イデアル（irreducible ideal）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (既約と可約)">
                <p>(1) 素イデアル <InlineMath math="\mathfrak{p}" /> は既約である。<InlineMath math="\mathfrak{p} = J \cap K" /> なら <InlineMath math="J K \subset \mathfrak{p}" /> だからである。</p>
                <p className="mt-2">(2) <InlineMath math="(x, y)^2 = (x^2, y) \cap (x, y^2)" /> は準素だが既約でない。</p>
            </ContentBox>

            <p className="leading-relaxed">分解の存在は、ネーター帰納法からすぐに出ます。分解できない反例の中で極大なものをとると、矛盾が起こります。</p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (既約分解の存在)">
                <p><InlineMath math="A" /> をネーター環とする。<InlineMath math="A" /> と異なる任意のイデアルは、有限個の既約イデアルの共通部分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反例があれば、極大な反例 <InlineMath math="I" /> がある（Theorem 1.1-1）。<InlineMath math="I" /> は既約でないので <InlineMath math="I = J \cap K" /> で、<InlineMath math="J" /> と <InlineMath math="K" /> は <InlineMath math="I" /> より大きい。<InlineMath math="J" />、<InlineMath math="K" /> は <InlineMath math="A" /> か、反例でないイデアルである。どちらでも <InlineMath math="I" /> は有限個の既約イデアルの共通部分となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">残る問題は、分解できないイデアルが準素かどうかです。次の補題が、分解定理の核心です。昇鎖条件がここでもう一度効きます。</p>

            <ContentBox type="lemma" title="Lemma 3.2-2 (既約なら準素)">
                <p>ネーター環の既約イデアルは準素イデアルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>剰余環に移り、<InlineMath math="(0)" /> が既約なら準素であることを示せばよい。<InlineMath math="x y = 0" /> かつ <InlineMath math="y \neq 0" /> とする。<InlineMath math="\mathrm{Ann}(x) \subset \mathrm{Ann}(x^2) \subset \cdots" /> はある <InlineMath math="n" /> で止まる。<InlineMath math="a \in (x^n) \cap (y)" /> をとると、<InlineMath math="a \in (y)" /> より <InlineMath math="x a = 0" /> である。<InlineMath math="a = b x^n" /> と書くと <InlineMath math="b x^{n+1} = 0" /> なので、<InlineMath math="b x^n = 0" />、すなわち <InlineMath math="a = 0" /> である。よって <InlineMath math="(x^n) \cap (y) = 0" /> で、<InlineMath math="(0)" /> の既約性と <InlineMath math="y \neq 0" /> から <InlineMath math="x^n = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2 つの補題を組み合わせると、ただちに分解定理が得られます。存在はこれで解決しましたが、次は分解がどこまで一通りに定まるかが問題です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分解定理</h2>

            <ContentBox type="theorem" title="Theorem 3.2-1 (ラスカー＝ネーター)">
                <p><InlineMath math="A" /> をネーター環、<InlineMath math="I \neq A" /> をイデアルとすると、次の形の分解がある。</p>
                <BlockMath math="I = \mathfrak{q}_1 \cap \mathfrak{q}_2 \cap \cdots \cap \mathfrak{q}_r" />
                <p className="mt-2">ここで各 <InlineMath math="\mathfrak{q}_i" /> は準素イデアルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 3.2-1 により <InlineMath math="I" /> は有限個の既約イデアルの共通部分で、Lemma 3.2-2 により各々は準素である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分解には、むだな成分が含まれることがあります。整数で同じ素数の冪をまとめるように、同じ根基をもつ成分はまとめられます。そのために次の性質を使います。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (同じ根基の準素イデアル)">
                <p><InlineMath math="\mathfrak{q}_1, \ldots, \mathfrak{q}_n" /> が <InlineMath math="\mathfrak{p}" /> 準素ならば、<InlineMath math="\displaystyle \mathfrak{q} = \bigcap \mathfrak{q}_i" /> も <InlineMath math="\mathfrak{p}" /> 準素である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \sqrt{\mathfrak{q}} = \bigcap \sqrt{\mathfrak{q}_i} = \mathfrak{p}" /> である。<InlineMath math="x y \in \mathfrak{q}" /> で <InlineMath math="x \notin \mathfrak{q}" /> なら、ある <InlineMath math="i" /> で <InlineMath math="x \notin \mathfrak{q}_i" /> なので、<InlineMath math="y \in \mathfrak{p}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">むだな成分を省き、根基の等しい成分をまとめた形を、分解の標準的な形として定義します。</p>

            <ContentBox type="definition" title="Definition 3.2-2 (最短準素分解)">
                <p>分解 <InlineMath math="\displaystyle I = \bigcap_{i=1}^r \mathfrak{q}_i" /> が次の 2 条件を満たすとき、<b>最短準素分解</b>という。</p>
                <p className="mt-2">(1) 根基 <InlineMath math="\sqrt{\mathfrak{q}_i}" /> はすべて異なる。</p>
                <p className="mt-2">(2) どの <InlineMath math="i" /> に対しても、<InlineMath math="\mathfrak{q}_i" /> は他の成分の共通部分を含まない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (最短分解の例)">
                <p>(1) <InlineMath math="(360) = (8) \cap (9) \cap (5)" /> は最短準素分解である。</p>
                <p className="mt-2">(2) <InlineMath math="(x) = (x) \cap (x, y)" /> はむだがある。<InlineMath math="(x) \subset (x, y)" /> なので <InlineMath math="(x, y)" /> を除ける。</p>
            </ContentBox>

            <p className="leading-relaxed">どんな準素分解からも、この操作で最短のものが作れます。</p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (最短分解の存在)">
                <p>ネーター環の <InlineMath math="A" /> でないイデアルは、最短準素分解をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.2-1 の分解で、同じ根基の成分は Proposition 3.2-1 により 1 つにまとめる。次に、他の成分の共通部分を含むものを 1 つずつ除く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分解定理から、極小素イデアルが有限個であることも再びわかります。整数の素因数分解との違いをまとめておきます。</p>

            <ContentBox type="remark" title="素因数分解との違い">
                <p>環 <InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> では元の素因数分解が一意でありません。それでも、イデアル <InlineMath math="(6)" /> の準素分解は存在します。ただし、分解の成分の現れ方は、次の節で見るように一意とは限りません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、準素分解の存在を示し、最短の形を定義しました。次の節では、分解のどの部分が一意に定まるかを調べます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ネーター環では、既約イデアルは準素である。</li>
                    <li>ネーター環のイデアルは、準素イデアルの共通部分に分解できる（ラスカー＝ネーター）。</li>
                    <li>根基が異なり、むだのない分解を最短準素分解という。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
