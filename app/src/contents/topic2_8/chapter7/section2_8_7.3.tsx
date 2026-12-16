import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_3_1 } from '../figures/Figures';

export default function DihedralGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまで、正多角形の対称性を表す群として二面体群の名前を何度か挙げてきました。本節では、二面体群 <InlineMath math="D_n" /> を <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> 上の変換の群として正確に定義し、回転 <InlineMath math="r" /> と鏡映 <InlineMath math="s" /> の関係式を導きます。さらに、正規部分群と中心を決定し、<InlineMath math="D_4" /> を例に正規性が推移的でないことを確かめます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二面体群の定義</h2>

            <p>
                正 <InlineMath math="n" /> 角形の頂点に反時計回りに <InlineMath math="0, 1, \ldots, n - 1" /> と番号を付けると、回転は番号を一定数ずらす変換、鏡映は番号の符号を反転してからずらす変換として表せます。そこで、次のように定義します。
            </p>

            <ContentBox type="definition" title="Definition 7.3-1 (二面体群)">
                <p><InlineMath math="n \geq 3" /> とする。<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> 上の変換</p>
                <BlockMath math="x \mapsto x + k, \qquad x \mapsto -x + k \qquad (k \in \mathbb{Z}/n\mathbb{Z})" />
                <p className="mt-2">全体の集合を <InlineMath math="D_n" /> と書く。Proposition 7.3-1 で示すように <InlineMath math="D_n" /> は写像の合成について群をなし、これを<b>二面体群（dihedral group）</b>という。記号 <InlineMath math="D_n" /> のほか、位数に合わせて <InlineMath math="D_{2n}" /> と書く流儀もある。とくに</p>
                <BlockMath math="r(x) = x + 1, \qquad s(x) = -x" />
                <p className="mt-2">とおく。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (正方形の対称性)">
                <p><InlineMath math="n = 4" /> とし、正方形の頂点に反時計回りに <InlineMath math="0, 1, 2, 3" /> と番号を付ける。</p>
                <p className="mt-2">(1) <InlineMath math="r" /> は <InlineMath math="0 \mapsto 1 \mapsto 2 \mapsto 3 \mapsto 0" /> と動かすので、<InlineMath math="90^\circ" /> の回転にあたる。</p>
                <p className="mt-2">(2) <InlineMath math="s" /> は <InlineMath math="0 \mapsto 0" />、<InlineMath math="1 \mapsto 3" />、<InlineMath math="2 \mapsto 2" />、<InlineMath math="3 \mapsto 1" /> と動かすので、頂点 <InlineMath math="0" /> と <InlineMath math="2" /> を通る対角線に関する鏡映にあたる。</p>
                <p className="mt-2">(3) <InlineMath math="rs(x) = -x + 1" /> は <InlineMath math="0 \leftrightarrow 1" />、<InlineMath math="2 \leftrightarrow 3" /> と入れ替えるので、辺 <InlineMath math="01" /> と辺 <InlineMath math="23" /> の中点を通る直線に関する鏡映にあたる。</p>

            </ContentBox>

            <Figure label="Figure 7.3-1" caption={<>正方形（<InlineMath math="n = 4" />）の対称性。回転 <InlineMath math="r" />、鏡映 <InlineMath math="s" />、<InlineMath math="rs" /> と、4本の鏡映軸と <InlineMath math="90^\circ" /> の回転で、位数8の群 <InlineMath math="D_4" /> が得られる。</>}>
                <Fig7_3_1 />
            </Figure>

            <p>
                定義の変換を <InlineMath math="r" /> と <InlineMath math="s" /> で表し、群の構造を決定します。
            </p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (二面体群の構造)">
                <p><InlineMath math="D_n" /> は写像の合成について位数 <InlineMath math="2n" /> の群であり、その元は</p>
                <BlockMath math="r^k, \quad r^k s \qquad (0 \leq k < n)" />
                <p className="mt-2">と一意に表される。さらに次の関係式が成り立つ。</p>
                <BlockMath math="r^n = s^2 = e, \qquad srs^{-1} = r^{-1}, \qquad sr^k = r^{-k}s" />

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r^k(x) = x + k" />、<InlineMath math="r^k s(x) = -x + k" /> なので、<InlineMath math="D_n" /> の元は <InlineMath math="r^k" />、<InlineMath math="r^k s" /> の形をしている。</p>
                <p className="mt-2">群であること：<InlineMath math="\varepsilon, \delta \in \{\pm 1\}" /> について、<InlineMath math="x \mapsto \varepsilon x + k" /> と <InlineMath math="x \mapsto \delta x + l" /> の合成（後者を先に施す）は <InlineMath math="x \mapsto \varepsilon\delta x + (\varepsilon l + k)" /> で、再び <InlineMath math="D_n" /> に属する。恒等写像は <InlineMath math="r^0" /> であり、<InlineMath math="x \mapsto \varepsilon x + k" /> の逆写像は <InlineMath math="x \mapsto \varepsilon x - \varepsilon k" /> である。写像の合成は結合的なので、<InlineMath math="D_n" /> は <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の対称群の部分群である。</p>
                <p className="mt-2">元が相異なること：<InlineMath math="r^k" /> どうしは <InlineMath math="0" /> の行き先 <InlineMath math="k" /> で区別される。<InlineMath math="r^k s" /> どうしも同様である。<InlineMath math="r^k = r^l s" /> とすると、すべての <InlineMath math="x" /> で <InlineMath math="x + k = -x + l" /> であり、<InlineMath math="x = 0" /> で <InlineMath math="k = l" />、<InlineMath math="x = 1" /> で <InlineMath math="2 = 0" /> となるが、<InlineMath math="n \geq 3" /> では <InlineMath math="\overline{2} \neq \overline{0}" /> なので矛盾する。よって <InlineMath math="|D_n| = 2n" /> である。</p>
                <p className="mt-2">関係式：<InlineMath math="r^n(x) = x + n = x" />、<InlineMath math="s^2(x) = x" /> である。また</p>
                <BlockMath math="\begin{aligned} srs^{-1}(x) &= s(r(-x)) \\ &= -(-x + 1) = x - 1 = r^{-1}(x) \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="sr^k(x) = -(x + k) = -x - k = r^{-k}s(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                関係式 <InlineMath math="sr^k = r^{-k}s" /> を使うと、<InlineMath math="D_n" /> の積はすべて <InlineMath math="r^k" />、<InlineMath math="r^k s" /> の形に整理できます。
            </p>

            <ContentBox type="example" title={<span>Example 7.3-2 (<InlineMath math="D_n" /> での計算)</span>}>
                <p>(1) <InlineMath math="(rs)(r^2 s) = r(sr^2)s = r \cdot r^{-2}s \cdot s = r^{-1}" /> である。</p>
                <p className="mt-2">(2) 鏡映 <InlineMath math="r^k s" /> について、<InlineMath math="(r^k s)^2 = r^k(sr^k)s = r^k r^{-k} s^2 = e" /> であり、<InlineMath math="r^k s \neq e" /> なので <InlineMath math="\mathrm{ord}(r^k s) = 2" /> である。一方 <InlineMath math="\mathrm{ord}(r) = n" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.3-3 (<InlineMath math="D_3 \cong S_3" />)</span>}>
                <p><InlineMath math="D_3" /> は 3 点集合 <InlineMath math="\mathbb{Z}/3\mathbb{Z} = \{0, 1, 2\}" /> の相異なる置換 6 個からなる。3 点集合の置換は全部で <InlineMath math="3! = 6" /> 個なので、<InlineMath math="D_3" /> は <InlineMath math="\{0, 1, 2\}" /> の対称群全体であり、番号を <InlineMath math="0, 1, 2 \mapsto 1, 2, 3" /> と付け替えると <InlineMath math="S_3" /> と同型である。この対応で <InlineMath math="r" /> は <InlineMath math="(1\,2\,3)" /> に、<InlineMath math="s" />（<InlineMath math="0" /> を固定し <InlineMath math="1, 2" /> を入れ替える）は <InlineMath math="(2\,3)" /> に対応する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="D_n" /> の正規部分群と中心</h2>

            <p>
                <InlineMath math="D_n" /> の部分群のうち、回転全体 <InlineMath math="\langle r \rangle" /> は指数 <InlineMath math="2" /> の巡回群です。その部分群は、すべて <InlineMath math="D_n" /> の正規部分群になります。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 7.3-1 (<InlineMath math="D_n" /> の正規部分群)</span>}>
                <p>(1) <InlineMath math="\langle r \rangle" /> の部分群は、すべて <InlineMath math="D_n" /> の正規部分群である。</p>
                <p className="mt-2">(2) <InlineMath math="n" /> が奇数なら、<InlineMath math="D_n" /> の正規部分群は <InlineMath math="\langle r \rangle" /> の部分群と <InlineMath math="D_n" /> 自身に限る。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\langle r \rangle" /> の部分群は巡回群なので（Theorem 2.2-2）、<InlineMath math="K = \langle r^m \rangle" /> と書ける。<InlineMath math="g = r^j" /> なら <InlineMath math="gr^mg^{-1} = r^m" /> であり、<InlineMath math="g = r^j s" /> なら</p>
                <BlockMath math="g r^m g^{-1} = r^j (s r^m s^{-1}) r^{-j} = r^j r^{-m} r^{-j} = r^{-m}" />
                <p className="mt-2">である。どちらも <InlineMath math="K" /> に属する。<InlineMath math="K" /> の元は <InlineMath math="r^m" /> の累乗であり、<InlineMath math="x \mapsto gxg^{-1}" /> は準同型なので <InlineMath math="gKg^{-1} \subset K" /> である。よって <InlineMath math="K \trianglelefteq D_n" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="N \trianglelefteq D_n" /> が <InlineMath math="\langle r \rangle" /> に含まれないとすると、ある鏡映 <InlineMath math="r^k s \in N" /> がある。正規性より</p>
                <BlockMath math="r(r^k s)r^{-1} = r^{k+1}(sr^{-1}) = r^{k+1} r s = r^{k+2}s \in N" />
                <p className="mt-2">であり、鏡映の位数が <InlineMath math="2" /> であることから</p>
                <BlockMath math="\begin{aligned} (r^{k+2}s)(r^k s)^{-1} &= (r^{k+2}s)(r^k s) \\ &= r^{k+2} r^{-k} s^2 = r^2 \in N \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="n" /> が奇数なら <InlineMath math="r = r^{n+1} = (r^2)^{(n+1)/2} \in N" /> なので <InlineMath math="\langle r \rangle \subset N" /> であり、さらにすべての鏡映 <InlineMath math="r^j s = r^{j-k}(r^k s)" /> が <InlineMath math="N" /> に属する。よって <InlineMath math="N = D_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="n" /> が偶数のときは、<InlineMath math="\langle r \rangle" /> に含まれない正規部分群も現れます。<InlineMath math="D_4" /> で部分群をすべて調べます。
            </p>

            <ContentBox type="example" title={<span>Example 7.3-4 (<InlineMath math="D_4" /> の部分群)</span>}>
                <p><InlineMath math="D_4 = \{e, r, r^2, r^3, s, rs, r^2s, r^3s\}" /> の部分群を位数ごとに数える。位数 <InlineMath math="2" /> の元は <InlineMath math="r^2" /> と 4 個の鏡映で、位数 <InlineMath math="4" /> の元は <InlineMath math="r, r^3" /> である。</p>
                <p className="mt-2">(1) 位数 <InlineMath math="1" />, <InlineMath math="8" />：<InlineMath math="\{e\}" /> と <InlineMath math="D_4" />。</p>
                <p className="mt-2">(2) 位数 <InlineMath math="2" />：<InlineMath math="\langle r^2 \rangle" />、<InlineMath math="\langle s \rangle" />、<InlineMath math="\langle rs \rangle" />、<InlineMath math="\langle r^2s \rangle" />、<InlineMath math="\langle r^3s \rangle" /> の 5 個。</p>
                <p className="mt-2">(3) 位数 <InlineMath math="4" />：巡回群は <InlineMath math="\langle r \rangle" /> だけである。巡回群でないものは単位元以外の元の位数が <InlineMath math="2" /> で（Proposition 3.3-1）、鏡映 <InlineMath math="r^i s" />、<InlineMath math="r^j s" /> を二つ含むと積 <InlineMath math="r^{i-j}" /> の位数が <InlineMath math="2" /> なので <InlineMath math="j = i \pm 2" /> となる。こうして <InlineMath math="\{e, r^2, s, r^2s\}" />、<InlineMath math="\{e, r^2, rs, r^3s\}" /> の 2 個が得られる。</p>
                <p className="mt-2">合計 <InlineMath math="10" /> 個である。このうち <InlineMath math="\{e\}" />、<InlineMath math="D_4" />、<InlineMath math="\langle r^2 \rangle" />、<InlineMath math="\langle r \rangle" /> は Theorem 7.3-1 (1) などから正規であり、位数 <InlineMath math="4" /> の 3 個は指数 <InlineMath math="2" /> なので正規である（Proposition 3.4-2）。一方 <InlineMath math="r(r^k s)r^{-1} = r^{k+2}s" /> より、鏡映が生成する位数 <InlineMath math="2" /> の部分群 4 個は正規でない。正規部分群は 6 個、正規でない部分群は 4 個である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.3-5 (正規性は推移的でない)">
                <p><InlineMath math="K = \langle s \rangle = \{e, s\}" />、<InlineMath math="H = \{e, r^2, s, r^2s\}" /> とする。<InlineMath math="H" /> はアーベル群なので <InlineMath math="K \trianglelefteq H" /> であり、<InlineMath math="H" /> は <InlineMath math="D_4" /> の指数 <InlineMath math="2" /> の部分群なので <InlineMath math="H \trianglelefteq D_4" /> である。しかし</p>
                <BlockMath math="rsr^{-1} = r^2s \notin K" />
                <p className="mt-2">なので、<InlineMath math="K" /> は <InlineMath math="D_4" /> の正規部分群でない。§4.1 で予告した、正規性が推移的でない例である。</p>

            </ContentBox>

            <p>
                最後に、<InlineMath math="D_n" /> の中心を決定します。結果は <InlineMath math="n" /> の偶奇で異なります。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 7.3-2 (<InlineMath math="D_n" /> の中心)</span>}>
                <p><InlineMath math="D_n" /> の中心は、<InlineMath math="n" /> が奇数なら <InlineMath math="Z(D_n) = \{e\}" />、<InlineMath math="n" /> が偶数なら</p>
                <BlockMath math="Z(D_n) = \{e, r^{n/2}\}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>鏡映 <InlineMath math="r^k s" /> は中心に属さない。実際、<InlineMath math="r(r^k s) = r^{k+1}s" />、<InlineMath math="(r^k s)r = r^k r^{-1}s = r^{k-1}s" /> であり、これらが等しいのは <InlineMath math="r^2 = e" /> のときだが、<InlineMath math="n \geq 3" /> なのでそうならない。</p>
                <p className="mt-2"><InlineMath math="r^k" />（<InlineMath math="0 \leq k < n" />）は <InlineMath math="r" /> のすべての累乗と可換なので、<InlineMath math="r^k" /> が中心に属することは <InlineMath math="s" /> と可換であることと同値である。<InlineMath math="sr^k = r^{-k}s" /> なので、これは <InlineMath math="r^k = r^{-k}" />、すなわち <InlineMath math="r^{2k} = e" />、すなわち <InlineMath math="n \mid 2k" /> と同値である（Proposition 2.3-1）。<InlineMath math="0 \leq k < n" /> でこれをみたすのは、<InlineMath math="k = 0" /> と、<InlineMath math="n" /> が偶数のときの <InlineMath math="k = n/2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                二面体群は、数学の外でも身近に現れます。
            </p>

            <ContentBox type="remark" title="身の回りの二面体群">
                <p>雪の結晶は <InlineMath math="D_6" />、正方形のタイルは <InlineMath math="D_4" /> の対称性をもち、多くの花や紋章、模様の対称性は二面体群で記述されます。化学では分子の形の対称性（点群）を分類する際に二面体群が現れ、分子の振動やスペクトルの解析に使われます。結晶学でも、結晶の対称性として可能なものは二面体群などの限られた群に分類されます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「二面体群<InlineMath math="D_n" />」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §7.4 では「小さな群の例（<InlineMath math="Q_8" />・<InlineMath math="V_4" />）」を扱います。
            </p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二面体群 <InlineMath math="D_n" /> は <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の変換 <InlineMath math="x \mapsto \pm x + k" /> 全体で、位数 <InlineMath math="2n" /> の群である。元は <InlineMath math="r^k" />、<InlineMath math="r^k s" /> と一意に書け、<InlineMath math="r^n = s^2 = e" />、<InlineMath math="sr^k = r^{-k}s" /> が成り立つ。</li>
                    <li><InlineMath math="D_3 \cong S_3" /> である。</li>
                    <li><InlineMath math="\langle r \rangle" /> の部分群は正規部分群であり、<InlineMath math="n" /> が奇数なら正規部分群はこれらと <InlineMath math="D_n" /> に限る。<InlineMath math="D_4" /> は部分群 10 個のうち 6 個が正規である。</li>
                    <li><InlineMath math="\langle s \rangle \trianglelefteq \langle r^2, s \rangle \trianglelefteq D_4" /> だが <InlineMath math="\langle s \rangle" /> は <InlineMath math="D_4" /> で正規でなく、正規性は推移的でない。</li>
                    <li><InlineMath math="Z(D_n)" /> は <InlineMath math="n" /> が奇数なら <InlineMath math="\{e\}" />、偶数なら <InlineMath math="\{e, r^{n/2}\}" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
