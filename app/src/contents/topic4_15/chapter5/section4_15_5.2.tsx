import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_5_2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">群の作用で、単位元以外の元が高々1点しか固定しないものがあります。平面の合同変換の中の、回転と平行移動からなる群はその例です。このような作用をもつ有限群では、不動点のない元の全体が、単位元とあわせて部分群になります。これがフロベニウスの定理です。群の言葉だけで述べられるのに、指標を使わない証明は知られていません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フロベニウス群</h2>

            <p className="leading-relaxed">まず、このような状況を部分群の言葉で表します。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (フロベニウス群)">
                <p><InlineMath math="H" /> を <InlineMath math="G" /> の自明でない真部分群とする。すべての <InlineMath math="x \notin H" /> に対して</p>
                <BlockMath math="H \cap x H x^{-1} = \{e\}" />
                <p className="mt-2">が成り立つとき、<InlineMath math="G" /> を<b>フロベニウス群</b>（Frobenius group）、<InlineMath math="H" /> を<b>フロベニウス補群</b>（Frobenius complement）という。集合</p>
                <BlockMath math="N = \{e\} \cup \Bigl( G \setminus \bigcup_{x \in G} x H x^{-1} \Bigr)" />
                <p className="mt-2">を<b>フロベニウス核</b>（Frobenius kernel）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (3次対称群とアフィン群)">
                <p><InlineMath math="S_3" /> の <InlineMath math="H = \langle (1\,2) \rangle" /> は条件を満たし、<InlineMath math="N" /> は単位元と2つの3次巡回置換で、<InlineMath math="A_3" /> である。<InlineMath math="\mathbb{F}_p" /> のアフィン変換群では、<InlineMath math="H = \{t \mapsto at\}" /> がフロベニウス補群で、<InlineMath math="N" /> は平行移動の群になる。</p>
            </ContentBox>

            <p className="leading-relaxed">例では、<InlineMath math="N" /> がいつも部分群になっていました。一般の場合は、<InlineMath math="N" /> の元の個数は簡単に分かりますが、積で閉じることは自明ではありません。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (核の元の個数)">
                <p>(1) <InlineMath math="|N| = [G : H]" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="N \setminus \{e\}" /> は、<InlineMath math="G/H" /> への左からの作用で不動点をもたない元の全体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x H x^{-1} = H" /> ならば <InlineMath math="x \in H" /> だから、<InlineMath math="H" /> の共役は <InlineMath math="[G : H]" /> 個あり、相異なる2つは単位元だけを共有する。よって</p>
                <BlockMath math="\begin{aligned} |N| &= |G| - [G : H] (|H| - 1) \\ &= [G : H] \end{aligned}" />
                <p className="mt-2">である。(2) は、<InlineMath math="g" /> が剰余類 <InlineMath math="xH" /> を固定することが <InlineMath math="g \in x H x^{-1}" /> と同値であることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">核の元の個数は、ちょうど補群の指数になりました。位数の関係だけを見れば、核と補群が群全体を分け合っているように見えます。ただし、この段階では、核が積で閉じるかどうかは分かりません。個数の公式を、具体的な群で確かめます。</p>

            <ContentBox type="example" title="Example 5.2-2 (核の大きさの確認)">
                <p><InlineMath math="p = 5" /> のアフィン群は位数 <InlineMath math="20" />、<InlineMath math="H" /> は位数 <InlineMath math="4" /> だから、<InlineMath math="|N| = 5" /> である。平行移動の群の位数と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フロベニウスの定理の証明</h2>

            <p className="leading-relaxed"><InlineMath math="H" /> の指標から、<InlineMath math="G" /> の指標をうまく作り、その核の共通部分として <InlineMath math="N" /> を得るのが方針です。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (フロベニウスの定理)">
                <p>フロベニウス群 <InlineMath math="G" /> において、<InlineMath math="N" /> は正規部分群であり、次が成り立つ。</p>
                <BlockMath math="G = N \rtimes H" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\psi" /> を <InlineMath math="H" /> の自明でない既約指標とし、<InlineMath math="\alpha = \psi - \psi(e) \, 1_H" />、<InlineMath math="\theta = \mathrm{Ind}\, \alpha + \psi(e) \, 1_G" /> とおく。</p>
                <p className="mt-2"><InlineMath math="h \in H" />、<InlineMath math="h \neq e" /> に対して、<InlineMath math="x^{-1} h x \in H" /> となるのは <InlineMath math="x \in H" /> のときだけだから <InlineMath math="(\mathrm{Ind}\, \alpha)(h) = \alpha(h)" /> であり、<InlineMath math="h = e" /> でも両辺は <InlineMath math="0" /> である。よって <InlineMath math="\mathrm{Res}\, \mathrm{Ind}\, \alpha = \alpha" /> である。相互律により</p>
                <BlockMath math="\begin{aligned} \langle \mathrm{Ind}\, \alpha, \mathrm{Ind}\, \alpha \rangle &= \langle \alpha, \alpha \rangle = 1 + \psi(e)^2, \\ \langle \mathrm{Ind}\, \alpha, 1_G \rangle &= \langle \alpha, 1_H \rangle = -\psi(e) \end{aligned}" />
                <p className="mt-2">となる。したがって <InlineMath math="\langle \theta, \theta \rangle = 1" /> であり、<InlineMath math="\theta(e) = \psi(e) > 0" /> だから、<InlineMath math="\theta" /> は <InlineMath math="G" /> の既約指標である。<InlineMath math="\theta" /> は <InlineMath math="H" /> 上で <InlineMath math="\psi" /> に一致し、<InlineMath math="N" /> の元では <InlineMath math="\theta(g) = \psi(e)" /> だから、<InlineMath math="N" /> は <InlineMath math="\theta" /> の核に含まれる。</p>
                <p className="mt-2">これらすべての核の共通部分を <InlineMath math="K" /> とする。<InlineMath math="K" /> は正規で <InlineMath math="N \subset K" /> である。<InlineMath math="K \cap H" /> の元はすべての <InlineMath math="\psi" /> の核に入るので自明であり、正規性から <InlineMath math="K \cap x H x^{-1}" /> も自明である。よって <InlineMath math="K \subset N" /> となり <InlineMath math="K = N" /> である。</p>
                <p className="mt-2"><InlineMath math="N \cap H = \{e\}" /> と <InlineMath math="|N| |H| = |G|" /> から、<InlineMath math="G = N \rtimes H" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明の要点は、誘導指標そのものは既約でなくても、差をとってから誘導し、定数を足し戻すと既約指標になる、というところにあります。共役の交わりが自明であるという仮定は、誘導した関数を補群に制限すると元に戻る、という形で使われました。定理による分解を、位数 12 の群で確かめます。</p>

            <ContentBox type="example" title="Example 5.2-3 (4次交代群)">
                <p><InlineMath math="A_4" /> で <InlineMath math="H = \langle (1\,2\,3) \rangle" /> とすると、<InlineMath math="H" /> の共役どうしは単位元だけを共有するので、<InlineMath math="A_4" /> はフロベニウス群である。<InlineMath math="N" /> はクラインの四元群 <InlineMath math="V_4" /> で、<InlineMath math="A_4 = V_4 \rtimes C_3" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">指標という関数を「差」と「和」で作り直すことで、正規部分群という群の構造が現れました。</p>

            <ContentBox type="remark" title="指標を使わない証明">
                <p>フロベニウスの定理は1901年に証明されましたが、現在まで、指標を使わない完全な証明は知られていません。トンプソンは、フロベニウス核が冪零群であることを示し、群の構造論に大きく貢献しました。</p>
            </ContentBox>

            <p className="leading-relaxed">フロベニウス群は、有限体のアフィン変換群をはじめ、置換群の理論の多くの場面に現れます。作用の言葉では、どの2点も固定する元が単位元だけであるような可移群として特徴づけられます。このとき核は、不動点をもたない元と単位元からなり、平行移動の役割を果たします。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>フロベニウス群では、共役の交わりが自明な部分群 <InlineMath math="H" /> がある。</li>
                    <li>核の元の個数は <InlineMath math="[G : H]" /> である。</li>
                    <li>フロベニウス核は正規部分群で、<InlineMath math="G = N \rtimes H" /> である（Theorem 5.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
