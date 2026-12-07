import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SelfAdjointExtensions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">微分作用素は、まず滑らかな関数の上で定義するのが自然です。そのときは対称にすぎません。自己共役作用素へ拡張できるのか、できるとすれば何通りあるのか。これを調べるのが拡大の理論です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">本質的自己共役性</h2>
            <p className="leading-relaxed">拡大がただ1つに定まる場合に、名前をつけます。</p>

            <ContentBox type="definition" title="Definition 10.8-1 (本質的自己共役と不足指数)">
                <p>対称作用素 <InlineMath math="T" /> の閉包 <InlineMath math="\overline{T}" /> が自己共役であるとき、<InlineMath math="T" /> は<b>本質的に自己共役（essentially self-adjoint）</b>であるという。次の次元の組 <InlineMath math="(n_+, n_-)" /> を <InlineMath math="T" /> の<b>不足指数（deficiency indices）</b>という。</p>
                <BlockMath math="n_\pm = \dim \mathrm{Ker}(T^\ast \mp i)" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.8-1 (半直線の運動量)">
                <p><InlineMath math="L^2(0,\infty)" /> で <InlineMath math="Tu = -iu'" />、<InlineMath math="D(T) = C_c^\infty(0,\infty)" /> とする。<InlineMath math="T^\ast w = iw" /> は <InlineMath math="w' = -w" />、解 <InlineMath math="e^{-x}" /> は <InlineMath math="L^2" /> に属する。<InlineMath math="T^\ast w = -iw" /> の解 <InlineMath math="e^{x}" /> は属さない。よって不足指数は <InlineMath math="(1, 0)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">本質的自己共役性は、不足指数で判定できます。</p>

            <ContentBox type="theorem" title="Theorem 10.8-1 (本質的自己共役性の判定)">
                <p>対称作用素 <InlineMath math="T" /> が本質的に自己共役であることは、<InlineMath math="n_+ = n_- = 0" /> と同値である。このとき <InlineMath math="T" /> の自己共役拡大は <InlineMath math="\overline{T}" /> だけである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T \subset T^\ast" /> で <InlineMath math="T^\ast" /> は閉なので <InlineMath math="T" /> は可閉であり、<InlineMath math="\overline{T}" /> は対称で <InlineMath math="\overline{T}^\ast = T^\ast" /> である。Theorem 10.6-2 (2) を <InlineMath math="\overline{T}" /> に適用すれば前半を得る。<InlineMath math="S" /> が <InlineMath math="T" /> の自己共役拡大ならば、<InlineMath math="S" /> は閉なので <InlineMath math="\overline{T} \subset S" /> である。随伴をとると <InlineMath math="S = S^\ast \subset \overline{T}^\ast = \overline{T}" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フォン・ノイマンの拡大理論</h2>
            <p className="leading-relaxed">不足指数が <InlineMath math="0" /> でない場合は、2つの不足空間をつなぐ写像が拡大を指定します。<InlineMath math="K_\pm = \mathrm{Ker}(T^\ast \mp i)" /> とします。</p>

            <ContentBox type="theorem" title="Theorem 10.8-2 (自己共役拡大の分類)">
                <p><InlineMath math="T" /> を閉対称作用素とする。<InlineMath math="T" /> の自己共役拡大は、ユニタリ作用素 <InlineMath math="V : K_+ \to K_-" /> と1対1に対応する。対応する拡大 <InlineMath math="S_V" /> は、<InlineMath math="x \in D(T)" />、<InlineMath math="w \in K_+" /> に対し次で与えられる。</p>
                <BlockMath math="S_V(x + w - Vw) = Tx + iw + iVw" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉性と対称性より <InlineMath math="\mathrm{Ran}(T \pm i)" /> は閉で、<InlineMath math="K_+ = \mathrm{Ran}(T+i)^\perp" />、<InlineMath math="K_- = \mathrm{Ran}(T-i)^\perp" /> である。</p>
                <p><InlineMath math="V" /> が与えられたとする。<InlineMath math="x + w - Vw" /> の形の元の全体を定義域として式で <InlineMath math="S_V" /> を定めると、<InlineMath math="S_V \subset T^\ast" /> なので矛盾なく定まる。<InlineMath math="y = w - Vw" /> とすると <InlineMath math="\langle Tx,y\rangle = \langle x, S_Vy\rangle" /> であり、<InlineMath math="\|Vw\| = \|w\|" /> より <InlineMath math="\langle i(w+Vw), w - Vw\rangle" /> は実数である。よって <InlineMath math="\langle S_Vu,u\rangle" /> は常に実数で、<InlineMath math="S_V" /> は対称である。また</p>
                <BlockMath math="\begin{aligned} (S_V + i)(x + y) &= (T+i)x + 2iw, \\ (S_V - i)(x + y) &= (T-i)x + 2iVw \end{aligned}" />
                <p>なので値域はともに <InlineMath math="H" /> である。Theorem 10.6-2 より <InlineMath math="S_V" /> は自己共役である。</p>
                <p>逆に <InlineMath math="S" /> を自己共役拡大とする。そのケーリー変換は <InlineMath math="\mathrm{Ran}(T+i)" /> 上で <InlineMath math="(T-i)(T+i)^{-1}" /> に一致するユニタリ作用素なので、直交補空間 <InlineMath math="K_+" /> を <InlineMath math="K_-" /> へユニタリに写す。これを <InlineMath math="V" /> とすれば、Theorem 10.7-1 の公式より <InlineMath math="S = S_V" /> である。<InlineMath math="V" /> はケーリー変換の制限なので、対応は1対1である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次元を比べれば、拡大の存在条件がわかります。</p>

            <ContentBox type="corollary" title="Corollary 10.8-1 (自己共役拡大の存在)">
                <p>対称作用素が自己共役拡大をもつことは、<InlineMath math="K_+" /> と <InlineMath math="K_-" /> がユニタリ同型であること（有限の場合は <InlineMath math="n_+ = n_-" />）と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>自己共役拡大は閉包の拡大でもあるので、閉対称作用素 <InlineMath math="\overline{T}" /> に Theorem 10.8-2 を適用する。<InlineMath math="\overline{T}^\ast = T^\ast" /> より不足空間は変わらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">不足指数が一致する典型例を調べます。</p>

            <ContentBox type="example" title="Example 10.8-2 (区間の運動量)">
                <p><InlineMath math="L^2(0,1)" /> で <InlineMath math="D(T) = C_c^\infty(0,1)" />、<InlineMath math="Tu = -iu'" /> とする。<InlineMath math="K_+" /> は <InlineMath math="e^{-x}" />、<InlineMath math="K_-" /> は <InlineMath math="e^{x}" /> の張る空間で、不足指数は <InlineMath math="(1,1)" /> である。自己共役拡大は、境界条件 <InlineMath math="u(1) = e^{i\theta}u(0)" />（<InlineMath math="\theta \in [0,2\pi)" />）をもつ作用素の族である。固有値は <InlineMath math="\theta + 2\pi k" />（<InlineMath math="k \in \mathbb{Z}" />）となり、拡大ごとにスペクトルが異なる。</p>
            </ContentBox>
            <p className="leading-relaxed">Example 10.8-1 の半直線では不足指数が一致しないので、自己共役拡大はありません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フリードリヒス拡大</h2>
            <p className="leading-relaxed">下に有界な対称作用素には、標準的な自己共役拡大があります。定数を加えて、下界を <InlineMath math="1" /> にしておきます。</p>

            <ContentBox type="theorem" title="Theorem 10.8-3 (フリードリヒス拡大)">
                <p>稠密に定義された対称作用素 <InlineMath math="T" /> が <InlineMath math="\langle Tx,x\rangle \ge \|x\|^2" /> を満たすならば、同じ下界をもつ自己共役拡大が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D(T)" /> に内積 <InlineMath math="\langle x,y\rangle_1 = \langle Tx,y\rangle" /> を入れ、完備化を <InlineMath math="\mathcal{V}" /> とする。<InlineMath math="\|x\| \le \|x\|_1" /> なので埋め込みは有界作用素 <InlineMath math="J : \mathcal{V} \to H" /> に拡張される。<InlineMath math="Jv = 0" />、<InlineMath math="x_n \to v" /> ならば、<InlineMath math="y \in D(T)" /> に対し <InlineMath math="\displaystyle \langle v,y\rangle_1 = \lim\langle x_n, Ty\rangle = 0" /> なので <InlineMath math="v = 0" /> であり、<InlineMath math="J" /> は単射である。</p>
                <p><InlineMath math="f \in H" /> に対し、リースの定理より <InlineMath math="\langle v, Bf\rangle_1 = \langle Jv, f\rangle" />（<InlineMath math="v \in \mathcal{V}" />）となる <InlineMath math="Bf \in \mathcal{V}" /> がある。<InlineMath math="G = JB" /> とすると <InlineMath math="\langle Gf,g\rangle = \langle Bf,Bg\rangle_1" /> なので、<InlineMath math="G" /> は有界な正の自己共役作用素である。<InlineMath math="D(T)" /> は稠密なので <InlineMath math="G" /> は単射である。<InlineMath math="S = G^{-1}" />（<InlineMath math="D(S) = \mathrm{Ran}\,G" />）は対称で全射である。<InlineMath math="y \in D(S^\ast)" /> に対し <InlineMath math="Su = S^\ast y" /> となる <InlineMath math="u" /> をとると <InlineMath math="y - u \perp \mathrm{Ran}\,S = H" /> なので、<InlineMath math="S" /> は自己共役である。</p>
                <p><InlineMath math="x \in D(T)" /> では <InlineMath math="\langle v,x\rangle_1 = \langle Jv, Tx\rangle" /> より <InlineMath math="B(Tx) = x" />、すなわち <InlineMath math="Sx = Tx" /> である。また <InlineMath math="u = Gf" /> に対し <InlineMath math="\langle Su,u\rangle = \|Bf\|_1^2 \ge \|u\|^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">微分作用素の場合に、この拡大が何になるかを述べます。</p>

            <ContentBox type="example" title="Example 10.8-3 (ディリクレ境界条件)">
                <p><InlineMath math="L^2(0,1)" /> の <InlineMath math="-u''" />（定義域 <InlineMath math="C_c^\infty(0,1)" />）のフリードリヒス拡大では、<InlineMath math="\mathcal{V}" /> は <InlineMath math="H_0^1(0,1)" /> になり、拡大はディリクレ境界条件 <InlineMath math="u(0) = u(1) = 0" /> の作用素である。他の境界条件の自己共役拡大も存在する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="シュレーディンガー作用素">
                <p>量子力学のハミルトニアン <InlineMath math="-\Delta + V" /> が <InlineMath math="C_c^\infty" /> 上で本質的に自己共役であれば、時間発展は一意に決まります。原子のクーロンポテンシャルについては、加藤敏夫が1951年にこれを証明しました。本質的自己共役でない場合は、特異点や境界での振る舞いを物理的な条件で指定する必要があります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§10.8 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>本質的自己共役性は、不足指数が <InlineMath math="(0,0)" /> であることと同値である（Theorem 10.8-1）。</li>
                    <li>自己共役拡大は、不足空間の間のユニタリ作用素で分類される（Theorem 10.8-2）。</li>
                    <li>下に有界な対称作用素はフリードリヒス拡大をもつ（Theorem 10.8-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
