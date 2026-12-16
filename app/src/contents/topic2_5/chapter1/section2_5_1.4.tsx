import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SubbaseOfTopology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「開基」はそれだけで位相を生成できる便利な道具でしたが、さらに条件を緩めた<strong>準開基 (Subbase)</strong> という概念があります。
                準開基は、和集合だけでなく「有限個の共通部分」も使って位相を生成するための最小限の部品集めです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">準開基の定義</h2>

            <p>
                開基（Theorem 1.3-1）とは異なり、準開基には「共通部分がまた準開基の元に含まれる」といった厳しい条件は一切ありません。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 (準開基)">
                <p>
                    集合 <InlineMath math="X" /> の部分集合族 <InlineMath math="\mathcal{S}" /> が、位相空間 <InlineMath math="(X, \mathcal{O})" /> の<strong>準開基</strong>であるとは、
                    <InlineMath math="\mathcal{S}" /> の元の<strong>有限個の共通部分</strong>の全体（これを <InlineMath math="\mathcal{B}" /> とする）が、位相 <InlineMath math="\mathcal{O}" /> の開基となることをいう。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (準開基の具体例)">
                <p>
                    実数直線 <InlineMath math="\mathbb{R}" /> において、
                    <InlineMath math="\mathcal{S} = \{ (-\infty, a) \mid a \in \mathbb{R} \} \cup \{ (b, \infty) \mid b \in \mathbb{R} \}" />
                    を考えると、これは通常の位相の準開基である。
                </p>
                <p className="mt-2">
                    なぜなら、有限交叉をとることで 
                    <InlineMath math="(-\infty, a) \cap (b, \infty) = (b, a) \quad (\text{if } b < a)" />
                    という開区間（開基の元）がすべて作れるからである。
                </p>
            </ContentBox>

            <p className="mt-4">
                一般に、任意の集合族 <InlineMath math="\mathcal{S}" /> が与えられたとき、それを準開基とする位相が一意に定まります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">準開基から位相を生成する</h2>

            <p>
                準開基から位相を作るには、 2 つのステップを踏みます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (準開基による位相の生成)">
                <p>
                    集合 <InlineMath math="X" /> の任意の集合族 <InlineMath math="\mathcal{S}" /> に対して、
                    <InlineMath math="\mathcal{S}" /> を含む最小の位相 <InlineMath math="\mathcal{O}" /> が存在する。
                </p>
                <ol className="list-decimal list-inside space-y-2 mt-4 ml-4">
                    <li>まず、<InlineMath math="\mathcal{S}" /> の有限個の元の共通部分をすべて集めて集合族 <InlineMath math="\mathcal{B}" /> を作る。（これが開基になる）</li>
                    <li>次に、<InlineMath math="\mathcal{B}" /> の任意の和集合をすべて集めて集合族 <InlineMath math="\mathcal{O}" /> を作る。</li>
                </ol>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{B} = \{ S_1 \cap \dots \cap S_n \mid S_i \in \mathcal{S}, n \geq 0 \}" /> とする（<InlineMath math="n = 0" /> のときの共通部分は <InlineMath math="X" /> とみなす）。</p>
                <p className="mt-2">(1) <InlineMath math="\mathcal{B}" /> は Theorem 1.3-1 の条件を満たす。<InlineMath math="X \in \mathcal{B}" /> であるから <InlineMath math="\displaystyle \bigcup_{B \in \mathcal{B}} B = X" /> である。また、<InlineMath math="B_1, B_2 \in \mathcal{B}" /> はそれぞれ <InlineMath math="\mathcal{S}" /> の有限個の元の共通部分であるから、<InlineMath math="B_1 \cap B_2" /> も <InlineMath math="\mathcal{S}" /> の有限個の元の共通部分であり、<InlineMath math="B_1 \cap B_2 \in \mathcal{B}" /> である。したがって、条件 2 は <InlineMath math="B_3 = B_1 \cap B_2" /> として成り立つ。</p>
                <p className="mt-2">(2) <InlineMath math="\mathcal{O}" /> を <InlineMath math="\mathcal{B}" /> の元の和集合全体とすると、Proposition 1.3-1 により <InlineMath math="\mathcal{O}" /> は位相であり、<InlineMath math="\mathcal{S} \subset \mathcal{B} \subset \mathcal{O}" /> である。</p>
                <p className="mt-2">(3) 最小性を示す。<InlineMath math="\mathcal{S}" /> を含む任意の位相を <InlineMath math="\mathcal{O}'" /> とする。<InlineMath math="\mathcal{O}'" /> は有限交叉について閉じているので <InlineMath math="\mathcal{B} \subset \mathcal{O}'" /> であり、さらに任意個の和集合について閉じているので <InlineMath math="\mathcal{O} \subset \mathcal{O}'" /> である。よって <InlineMath math="\mathcal{O}" /> は <InlineMath math="\mathcal{S}" /> を含む最小の位相である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                準開基から位相を実際に生成する手順を、具体例で追ってみましょう。
            </p>
            <ContentBox type="example" title="Example 1.4-2 (準開基から位相を生成する計算)">
                <p><InlineMath math="X = \{1, 2, 3, 4\}" /> 上の族 <InlineMath math="\mathcal{S} = \{\{1, 2, 3\}, \{2, 3, 4\}, \{3, 4\}\}" /> を準開基とする。有限交叉をすべて求めると、<InlineMath math="X" />（空個の共通部分）、<InlineMath math="\{1, 2, 3\}" />、<InlineMath math="\{2, 3, 4\}" />、<InlineMath math="\{3, 4\}" />、<InlineMath math="\{2, 3\}" />、<InlineMath math="\{3\}" /> である。</p>
                <p className="mt-2">これらの和集合全体が生成される位相であり、次のようになる。</p>
                <BlockMath math="\begin{aligned} \mathcal{O} = \{&\emptyset, \{3\}, \{2, 3\}, \{3, 4\}, \\ &\{1, 2, 3\}, \{2, 3, 4\}, X\} \end{aligned}" />
                <p className="mt-2">たとえば <InlineMath math="\{2, 3\} \cup \{3, 4\} = \{2, 3, 4\}" /> であり、<InlineMath math="\{2, 3\} \cap \{3, 4\} = \{3\}" /> であるから、公理が成り立つ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">具体例</h2>

            <p>
                準開基が最も力を発揮するのは、新しい空間を構成するときです。
            </p>

            <ContentBox type="example" title="Example 1.4-3 (積位相への応用)">
                <p><InlineMath math="X = Y = \mathbb{R}" /> とし、通常の位相を考える。<InlineMath math="X \times Y" /> の部分集合族 <InlineMath math="\mathcal{S} = \{ U \times \mathbb{R} \mid U \text{ は開集合} \} \cup \{ \mathbb{R} \times V \mid V \text{ は開集合} \}" /> を準開基とする。</p>
                <p className="mt-2">たとえば <InlineMath math="(0, 1) \times \mathbb{R}" /> と <InlineMath math="\mathbb{R} \times (2, 3)" /> の共通部分は、開長方形 <InlineMath math="(0, 1) \times (2, 3)" /> である。一般に、<InlineMath math="(U \times \mathbb{R}) \cap (\mathbb{R} \times V) = U \times V" /> であるから、有限交叉全体は開集合どうしの直積 <InlineMath math="U \times V" /> を含み、これが開基となる。この位相が §5.2 で扱う積位相である。</p>
            </ContentBox>



            <p>
                準開基の利点は、位相を指定するのに必要な情報が少なくて済むことです。
            </p>
            <ContentBox type="remark" title="準開基の経済性">
                <p>位相を指定するとき、すべての開集合を列挙するのは現実的ではありません。開基を与えれば和集合で十分ですが、準開基はさらに少ない情報で位相を指定できます。たとえば有限個の元からなる準開基が、無限個の開集合をもつ位相を生成することもあります。</p>
                <p className="mt-2">この「条件を与えて、それを含む最小の位相を作る」という構成は、§3.4 の始位相・終位相や、§5.2 の積位相でも中心的な役割を果たします。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で扱った「準開基から位相を生成する」の内容を、次にまとめます。次の第2章では「開集合・閉集合・近傍」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>準開基</strong>とは、その有限個の共通部分が開基となるような集合族である。</li>
                    <li>任意の集合族を準開基として、最小の位相を常に生成できる。</li>
                    <li>位相の生成プロセス：<strong>(準開基) <InlineMath math="\xrightarrow{\text{有限交叉}}" /> (開基) <InlineMath math="\xrightarrow{\text{任意合併}}" /> (位相)</strong>。</li>
                    <li>直積空間などの複雑な空間の位相を簡潔に定義するために重宝される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
