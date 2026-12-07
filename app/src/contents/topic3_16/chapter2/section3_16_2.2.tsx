import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExamplesOfFunctors() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">本節では、代数と位相に現れる代表的な関手を調べます。構造を忘れる関手、構造を自由に生成する関手、空間から群を取り出す関手の3種類です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">忘却関手と自由な構成</h2>
            <p className="leading-relaxed">最も単純な関手は、構造の一部を捨てるものです。群をただの集合とみなし、群準同型をただの写像とみなします。このような関手を<b>忘却関手（forgetful functor）</b>と呼び、多くの場合 <InlineMath math="U" /> で表します。</p>

            <ContentBox type="example" title="Example 2.2-1 (忘却関手)">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="U \colon \mathbf{Grp} \to \mathbf{Set}" /> は群を台集合に送る。</li>
                    <li><InlineMath math="U \colon \mathbf{Top} \to \mathbf{Set}" /> は位相を忘れる。</li>
                    <li><InlineMath math="\mathbf{Ring} \to \mathbf{Ab}" /> は乗法を忘れ、加法群を残す。</li>
                </ul>
                <p>いずれも射は写像として変えないので、合成と恒等射を保つ。</p>
            </ContentBox>
            <p className="leading-relaxed">逆向きに、集合から「余分な関係をもたない」代数系を作る構成があります。その特徴は、次の普遍的な性質です。一般の形で述べておきます。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (普遍射)">
                <p>関手 <InlineMath math="G \colon \mathcal{D} \to \mathcal{C}" /> と <InlineMath math="\mathcal{C}" /> の対象 <InlineMath math="A" /> をとる。<InlineMath math="\mathcal{D}" /> の対象 <InlineMath math="R" /> と射 <InlineMath math="\eta \colon A \to G R" /> の組が <InlineMath math="A" /> から <InlineMath math="G" /> への<b>普遍射（universal arrow）</b>であるとは、任意の対象 <InlineMath math="X" /> と射 <InlineMath math="g \colon A \to G X" /> に対し、次を満たす射 <InlineMath math="\overline{g} \colon R \to X" /> がただ1つ存在することをいう。</p>
                <BlockMath math="G(\overline{g}) \circ \eta = g" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (自由ベクトル空間と自由群)">
                <p>集合 <InlineMath math="S" /> に対し、<InlineMath math="S" /> を基底とするベクトル空間 <InlineMath math="k^{(S)}" /> と包含 <InlineMath math="\eta_S \colon S \to k^{(S)}" /> は、<InlineMath math="S" /> から忘却関手 <InlineMath math="\mathbf{Vect}_k \to \mathbf{Set}" /> への普遍射である。写像 <InlineMath math="g \colon S \to V" /> は、基底の行き先として、線形写像にただ一通りに拡張できるからである。同様に、<InlineMath math="S" /> の元を生成元とする<b>自由群（free group）</b> <InlineMath math="F(S)" />（<InlineMath math="\mathbb{Z}" /> の <InlineMath math="S" /> 個の自由積、3-13 位相幾何学）は、<InlineMath math="\mathbf{Grp}" /> の忘却関手への普遍射を与える。</p>
            </ContentBox>
            <p className="leading-relaxed">普遍射が各対象にあれば、それらは自動的に関手にまとまります。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (普遍射から定まる関手)">
                <p><InlineMath math="\mathcal{C}" /> の各対象 <InlineMath math="A" /> に普遍射 <InlineMath math="\eta_A \colon A \to G F A" /> が与えられているとする。このとき、対象の対応 <InlineMath math="A \mapsto FA" /> は、次を満たす関手 <InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> にただ一通りに拡張される。ここで <InlineMath math="a \colon A \to B" /> は任意の射である。</p>
                <BlockMath math="G(F a) \circ \eta_A = \eta_B \circ a" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>射 <InlineMath math="\eta_B a \colon A \to G F B" /> に普遍性を適用すると、条件を満たす <InlineMath math="F a \colon F A \to F B" /> がただ1つ定まる。これで一意性もわかる。<InlineMath math="a = \mathrm{id}_A" /> のとき、<InlineMath math="\mathrm{id}_{FA}" /> は条件を満たすので <InlineMath math="F(\mathrm{id}_A) = \mathrm{id}_{FA}" /> である。<InlineMath math="b \colon B \to C" /> については次のようになる。</p>
                <BlockMath math="\begin{aligned} G(F b \circ F a)\, \eta_A &= G(F b)\, \eta_B\, a \\ &= \eta_C\, b\, a \end{aligned}" />
                <p>一意性により <InlineMath math="F(b a) = F b \circ F a" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">こうして得られる <InlineMath math="F" /> を、<InlineMath math="G" /> に対する<b>自由関手（free functor）</b>と呼びます。Chapter 6 では、これが随伴という概念の典型例であることを示します。</p>

            <ContentBox type="example" title="Example 2.2-3 (アーベル化)">
                <p>群 <InlineMath math="G" /> の交換子部分群 <InlineMath math="[G, G]" /> による商 <InlineMath math="G^{\mathrm{ab}} = G / [G, G]" /> を<b>アーベル化（abelianization）</b>という。アーベル群への準同型は交換子を単位元に送るので、<InlineMath math="G^{\mathrm{ab}}" /> を一意に経由する。よって射影 <InlineMath math="G \to G^{\mathrm{ab}}" /> は、<InlineMath math="G" /> から包含関手 <InlineMath math="\mathbf{Ab} \to \mathbf{Grp}" /> への普遍射である。Proposition 2.2-1 により、アーベル化は関手 <InlineMath math="\mathbf{Grp} \to \mathbf{Ab}" /> になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">位相と代数からの関手</h2>
            <p className="leading-relaxed">次に、3-13 位相幾何学の基本群を、関手の言葉で述べ直します。</p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (基本群関手)">
                <p>基点付き空間 <InlineMath math="(X, x_0)" /> に基本群 <InlineMath math="\pi_1(X, x_0)" /> を、基点を保つ連続写像 <InlineMath math="f" /> に誘導準同型 <InlineMath math="f_{\ast}[\gamma] = [f \circ \gamma]" /> を対応させると、関手 <InlineMath math="\pi_1 \colon \mathbf{Top}_{\ast} \to \mathbf{Grp}" /> が定まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f_{\ast}" /> が well-defined な群準同型であることは、3-13 位相幾何学で示した。ループ <InlineMath math="\gamma" /> について <InlineMath math="(g \circ f) \circ \gamma = g \circ (f \circ \gamma)" /> なので <InlineMath math="(g f)_{\ast} = g_{\ast} f_{\ast}" /> である。また <InlineMath math="\mathrm{id} \circ \gamma = \gamma" /> なので <InlineMath math="\mathrm{id}_{\ast} = \mathrm{id}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">関手であるという性質だけから、強い結論が引き出せます。</p>

            <ContentBox type="example" title="Example 2.2-4 (円板から円周へのレトラクションは存在しない)">
                <p><InlineMath math="i \colon S^1 \to D^2" /> を包含とし、<InlineMath math="r \colon D^2 \to S^1" /> が <InlineMath math="r i = \mathrm{id}" /> を満たすとする（基点は <InlineMath math="S^1" /> にとる）。関手性により <InlineMath math="r_{\ast} i_{\ast} = \mathrm{id}" /> である。ところが <InlineMath math="\pi_1(S^1) \cong \mathbb{Z}" />、<InlineMath math="\pi_1(D^2) = 1" /> なので、<InlineMath math="\mathbb{Z}" /> の恒等写像が自明な群を経由することになり、矛盾する。</p>
            </ContentBox>
            <p className="leading-relaxed">反変関手の例も挙げておきます。</p>

            <ContentBox type="example" title="Example 2.2-5 (反変関手の例)">
                <ul className="list-disc list-inside space-y-1">
                    <li>双対空間：<InlineMath math="V \mapsto V^{\ast} = \mathrm{Hom}_k(V, k)" />、線形写像 <InlineMath math="f" /> は <InlineMath math="f^{\ast}(\varphi) = \varphi \circ f" /> に送る。</li>
                    <li>べき集合：<InlineMath math="X \mapsto \mathcal{P}(X)" />（<InlineMath math="2^X" />、<InlineMath math="\mathfrak{P}(X)" /> とも書く）、写像 <InlineMath math="f" /> は逆像をとる写像 <InlineMath math="f^{-1}" /> に送る。</li>
                    <li>連続関数環：<InlineMath math="X \mapsto C(X)" />、連続写像 <InlineMath math="f" /> は <InlineMath math="\varphi \mapsto \varphi \circ f" /> に送る。</li>
                </ul>
                <p>べき集合には、像をとる写像によって共変関手にする方法もある。対象の対応が同じでも、射の対応が違えば別の関手である。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、可換環の圏からの関手を挙げます。次章で、この2つの関手を結ぶ対応を調べます。</p>

            <ContentBox type="example" title="Example 2.2-6 (一般線形群と単元群)">
                <p>可換環 <InlineMath math="R" /> に、可逆な <InlineMath math="n" /> 次行列の群 <InlineMath math="\mathrm{GL}_n(R)" /> を対応させる。環準同型は行列の成分ごとに適用する。これは関手 <InlineMath math="\mathrm{GL}_n \colon \mathbf{CRing} \to \mathbf{Grp}" /> である。単元群 <InlineMath math="R^{\times}" /> を対応させる <InlineMath math="(-)^{\times}" /> も同様に関手であり、<InlineMath math="n = 1" /> のとき <InlineMath math="\mathrm{GL}_1" /> と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">一方で、対象の対応があっても関手にならない場合があります。</p>

            <ContentBox type="remark" title="関手にならない対応">
                <p>すべての「自然に見える」対応が関手になるわけではありません。群にその中心を対応させる操作は、射の対応が定まりません。準同型は中心の元を中心の外へ送ることがあるからです。対象の対応を考えたら、射がどう移るかを必ず確かめる必要があります。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、関手が射や対象をどの程度忠実に写すかを調べます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>忘却関手は構造を捨て、自由関手は普遍射によって構造を生成する。</li>
                    <li>各対象の普遍射は、ただ一通りに関手にまとまる。</li>
                    <li>基本群は <InlineMath math="\mathbf{Top}_{\ast}" /> から <InlineMath math="\mathbf{Grp}" /> への関手である。</li>
                    <li>関手性により、位相の問題を群の問題に翻訳できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
