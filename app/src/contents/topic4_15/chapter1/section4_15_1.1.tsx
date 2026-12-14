import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4151 } from '../figures/Figures';

export default function Content4_15_1_1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">群は、対称性を抽象化した代数系です。しかし、抽象的な群の元は、そのままでは計算の手がかりがあまりありません。そこで、群の元をベクトル空間の線形変換、つまり行列に移して、線形代数の道具で調べます。これが表現論の基本的な考え方です。固有値やトレースといった数値を取り出せるようになるので、群そのものの性質まで分かることがあります。</p>

            <p className="leading-relaxed">以下、この科目では、断らない限り <InlineMath math="G" /> は有限群、ベクトル空間は複素数体 <InlineMath math="\mathbb{C}" /> 上の有限次元ベクトル空間とします。群の単位元は <InlineMath math="e" /> と書きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形表現の定義</h2>

            <p className="leading-relaxed">群の元を線形変換に移すとき、群の積が変換の合成に対応していなければ、群の構造は伝わりません。そこで、準同型であることを要求します。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (線形表現)">
                <p><InlineMath math="V" /> をベクトル空間とする。群の準同型</p>
                <BlockMath math="\rho : G \to GL(V)" />
                <p className="mt-2">を <InlineMath math="G" /> の <InlineMath math="V" /> 上の<b>線形表現</b>（linear representation）、または単に<b>表現</b>という。<InlineMath math="V" /> を表現空間、<InlineMath math="\dim V" /> を表現の<b>次数</b>（degree）または次元という。<InlineMath math="\rho(g) v" /> を <InlineMath math="gv" /> とも書き、<InlineMath math="V" /> を表現と呼ぶこともある。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (巡回群の回転表現)">
                <p>位数 <InlineMath math="n" /> の巡回群 <InlineMath math="C_n = \langle r \rangle" /> に対し、<InlineMath math="\theta = 2\pi / n" /> として</p>
                <BlockMath math="\rho(r^k) = \begin{pmatrix} \cos k\theta & -\sin k\theta \\ \sin k\theta & \cos k\theta \end{pmatrix}" />
                <p className="mt-2">と定める。回転角は和に対して加法的で、<InlineMath math="\rho(r^n) = I" /> だから、<InlineMath math="\rho" /> は <InlineMath math="C_n" /> の 2 次の表現である。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>位数3の巡回群の回転表現。生成元は正三角形の頂点を順に移す。</>}>
                <Fig4151 />
            </Figure>

            <p className="leading-relaxed">この例では、群の元が、正三角形や正 <InlineMath math="n" /> 角形を保つ回転として目に見える形になりました。同じ群でも、移し方はいくつもあります。では、見かけの違う2つの表現は、いつ同じものとみなせるのでしょうか。基底を取り替えると行列の形は変わるので、基底の取り方によらない同一視が必要です。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (表現の同値)">
                <p>表現 <InlineMath math="\rho : G \to GL(V)" /> と <InlineMath math="\sigma : G \to GL(W)" /> に対し、線形同型 <InlineMath math="T : V \to W" /> で、すべての <InlineMath math="g \in G" /> について</p>
                <BlockMath math="T \circ \rho(g) = \sigma(g) \circ T" />
                <p className="mt-2">を満たすものがあるとき、<InlineMath math="\rho" /> と <InlineMath math="\sigma" /> は<b>同値</b>（equivalent）または<b>同型</b>（isomorphic）であるといい、<InlineMath math="V \cong W" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (回転表現の対角化)">
                <p><InlineMath math="C_n" /> の回転表現を <InlineMath math="\mathbb{C}^2" /> 上で考える。<InlineMath math="u = (1, -i)" />、<InlineMath math="v = (1, i)" />、<InlineMath math="\omega = e^{2\pi i / n}" /> とすると</p>
                <BlockMath math="\rho(r) u = \omega u, \quad \rho(r) v = \omega^{-1} v" />
                <p className="mt-2">となる。よって基底 <InlineMath math="u, v" /> に関して <InlineMath math="\rho(r^k)" /> は対角行列 <InlineMath math="\mathrm{diag}(\omega^k, \omega^{-k})" /> になり、<InlineMath math="\rho" /> はこの対角行列で与えられる表現と同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">実数の範囲では回転は対角化できませんが、複素数まで広げると、2つの独立な向きに分解できました。表現論で複素数体を使う理由の1つが、ここにあります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">表現の例</h2>

            <p className="leading-relaxed">どんな有限群にも、その構造だけから自然に作れる表現があります。群が集合に作用しているとき、その集合の元を基底とするベクトル空間を考えればよいのです。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (自明表現・置換表現・正則表現)">
                <p>(1) すべての <InlineMath math="g \in G" /> を <InlineMath math="\mathrm{id}_V" /> に移す 1 次元の表現を<b>自明表現</b>（trivial representation）という。</p>
                <p className="mt-2">(2) <InlineMath math="G" /> が有限集合 <InlineMath math="X" /> に作用するとする。<InlineMath math="\{e_x\}_{x \in X}" /> を基底とするベクトル空間 <InlineMath math="\mathbb{C}[X]" /> 上の表現</p>
                <BlockMath math="g e_x = e_{gx}" />
                <p className="mt-2">を<b>置換表現</b>（permutation representation）という。</p>
                <p className="mt-2">(3) <InlineMath math="X = G" /> に左からの積で作用させたときの置換表現を<b>正則表現</b>（regular representation）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (3次対称群の置換表現)">
                <p><InlineMath math="S_3" /> を <InlineMath math="\{1, 2, 3\}" /> に作用させる。互換 <InlineMath math="(1\,2)" /> と巡回置換 <InlineMath math="(1\,2\,3)" /> は、基底 <InlineMath math="e_1, e_2, e_3" /> に関してそれぞれ</p>
                <BlockMath math="\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \ \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}" />
                <p className="mt-2">で表される。どの置換の行列も、各行と各列に <InlineMath math="1" /> がちょうど1つある。</p>
            </ContentBox>

            <p className="leading-relaxed">置換表現は次数が <InlineMath math="|X|" /> で、正則表現は次数が <InlineMath math="|G|" /> です。正則表現は一見大きすぎるように見えますが、この章の最後で、すべての「基本的な表現」がその中に現れることが分かります。反対に、最も小さい表現は1次の表現です。1次の表現は行列が数になるので、完全に調べることができます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (1次の表現)">
                <p><InlineMath math="\lambda : G \to \mathbb{C}^{\times} = GL(\mathbb{C})" /> を 1 次の表現とする。</p>
                <p className="mt-2">(1) <InlineMath math="\lambda(g)" /> は 1 の冪根であり、<InlineMath math="|\lambda(g)| = 1" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\lambda" /> は交換子群 <InlineMath math="[G, G]" /> 上で <InlineMath math="1" /> であり、剰余群 <InlineMath math="G / [G, G]" /> の 1 次の表現から得られる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="g" /> の位数を <InlineMath math="d" /> とすると <InlineMath math="\lambda(g)^d = \lambda(g^d) = 1" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{C}^{\times}" /> は可換だから、交換子について</p>
                <BlockMath math="\lambda(g h g^{-1} h^{-1}) = 1" />
                <p className="mt-2">となる。よって <InlineMath math="[G, G] \subset \ker \lambda" /> であり、<InlineMath math="\lambda" /> は剰余群上の準同型を誘導する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題により、1次の表現を数え上げる問題は、可換な群 <InlineMath math="G / [G, G]" /> の問題になります。</p>

            <ContentBox type="example" title="Example 1.1-4 (3次対称群の1次の表現)">
                <p><InlineMath math="S_3" /> の交換子群は交代群 <InlineMath math="A_3" /> であり、<InlineMath math="S_3 / A_3" /> は位数 <InlineMath math="2" /> である。位数 <InlineMath math="2" /> の群の 1 次の表現は、生成元を <InlineMath math="1" /> か <InlineMath math="-1" /> に移す2つだけである。したがって <InlineMath math="S_3" /> の 1 次の表現は、自明表現と、置換の符号を対応させる<b>符号表現</b>（sign representation）<InlineMath math="\mathrm{sgn}" /> の2つである。</p>
            </ContentBox>

            <p className="leading-relaxed">このように、群の構造の情報は、表現の一覧に反映されます。次の節では、大きな表現の中から小さな表現を取り出す方法を考えます。</p>

            <ContentBox type="remark" title="表現論の始まり">
                <p>表現論は、19世紀の終わりにフロベニウスが、有限群の「群行列式」の因数分解を研究したことから始まりました。当初は行列を使わずに指標という数値の関数が扱われ、その後、バーンサイドやシューアによって、行列への準同型として整理されました。現在では、数論、幾何学、量子力学など、対称性が現れる多くの分野の基本的な言葉になっています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、表現という対象と、それを比べるための同値という関係を用意しました。今後の目標は、与えられた群の表現を、同値を除いてすべて書き出すことです。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>表現は、群から <InlineMath math="GL(V)" /> への準同型である。</li>
                    <li>群の作用と可換な線形同型があるとき、2つの表現は同値である。</li>
                    <li>群の集合への作用から置換表現が作られ、左からの積からは正則表現が得られる。</li>
                    <li>1次の表現は、<InlineMath math="G / [G, G]" /> の1次の表現と同じものである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
