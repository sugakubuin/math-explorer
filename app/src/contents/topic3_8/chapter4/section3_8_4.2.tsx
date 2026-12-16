import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SemidirectProduct() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                内部直積では 2 つの部分群がともに正規であることを要求しました。片方だけが正規である場合、たとえば <InlineMath math="S_3 = A_3\{e, (1\,2)\}" /> のような場合にも、群は 2 つの部分群から組み立てられています。ただし今度は、正規でない側が正規な側に共役で作用し、元どうしが可換になりません。この作用まで含めて群を構成するのが半直積です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">半直積の構成</h2>

            <p className="leading-relaxed">
                群 <InlineMath math="N" /> の自己同型全体は、写像の合成で群 <InlineMath math="\mathrm{Aut}(N)" /> をなします。群 <InlineMath math="H" /> から <InlineMath math="\mathrm{Aut}(N)" /> への準同型 <InlineMath math="\varphi" /> は、<InlineMath math="H" /> が <InlineMath math="N" /> に自己同型として作用することを表します。<InlineMath math="\varphi(h)" /> を <InlineMath math="\varphi_h" /> と書きます。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 (外部半直積)">
                <p>群 <InlineMath math="N, H" /> と準同型 <InlineMath math="\varphi : H \to \mathrm{Aut}(N)" /> について、集合 <InlineMath math="N \times H" /> に積</p>
                <BlockMath math="(n, h)(n', h') = (n\,\varphi_h(n'),\ hh')" />
                <p>を入れたものを、<InlineMath math="N" /> と <InlineMath math="H" /> の <InlineMath math="\varphi" /> による（外部）半直積（semidirect product）といい、<InlineMath math="N \rtimes_\varphi H" /> と書く。<InlineMath math="\varphi" /> が明らかなときは <InlineMath math="N \rtimes H" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (直積と二面体群)">
                <p>(1) <InlineMath math="\varphi" /> が自明な準同型（すべての <InlineMath math="h" /> について <InlineMath math="\varphi_h = \mathrm{id}_N" />）なら、積は <InlineMath math="(nn', hh')" /> となり、半直積は直積 <InlineMath math="N \times H" /> に一致する。</p>
                <p>(2) <InlineMath math="N = \mathbb{Z}/n\mathbb{Z}" />、<InlineMath math="H = \mathbb{Z}/2\mathbb{Z}" /> とし、<InlineMath math="\varphi_0 = \mathrm{id}" />、<InlineMath math="\varphi_1(x) = -x" /> とする。<InlineMath math="\varphi_1 \circ \varphi_1 = \mathrm{id}" /> なので <InlineMath math="\varphi" /> は準同型である。演算を加法で書くと積は <InlineMath math="(x, \varepsilon)(x', \varepsilon') = (x + \varphi_\varepsilon(x'), \varepsilon + \varepsilon')" /> である。<InlineMath math="r = (1, 0)" />、<InlineMath math="s = (0, 1)" /> とおくと、<InlineMath math="r^n = (n, 0) = (0, 0)" />、<InlineMath math="s^2 = (0, 0)" /> であり、</p>
                <BlockMath math="\begin{aligned} sr &= (0 + \varphi_1(1),\ 1) = (-1, 1), \\ r^{-1}s &= (-1 + 0,\ 1) = (-1, 1) \end{aligned}" />
                <p>より <InlineMath math="srs^{-1} = r^{-1}" /> である。これは二面体群 <InlineMath math="D_n" /> の関係式（2-8 群論I の Proposition 7.3-1）と同じであり、実際 <InlineMath math="\mathbb{Z}/n\mathbb{Z} \rtimes \mathbb{Z}/2\mathbb{Z} \cong D_n" /> となる（Example 4.2-3 (2) と Theorem 4.2-1）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定義した積が実際に群を与えることと、<InlineMath math="N" /> と <InlineMath math="H" /> が半直積の中にどう入っているかを確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (半直積の基本性質)">
                <p><InlineMath math="G = N \rtimes_\varphi H" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="G" /> は単位元 <InlineMath math="(e, e)" /> をもつ群であり、<InlineMath math="(n, h)" /> の逆元は <InlineMath math="(\varphi_{h^{-1}}(n^{-1}),\ h^{-1})" /> である。</p>
                <p>(2) <InlineMath math="\bar{N} = N \times \{e\}" /> は <InlineMath math="G" /> の正規部分群で <InlineMath math="N" /> と同型であり、<InlineMath math="\bar{H} = \{e\} \times H" /> は <InlineMath math="H" /> と同型な部分群である。<InlineMath math="G/\bar{N} \cong H" /> である。</p>
                <p>(3) <InlineMath math="(e, h)(n, e)(e, h)^{-1} = (\varphi_h(n), e)" /> である。すなわち <InlineMath math="\bar{H}" /> の <InlineMath math="\bar{N}" /> への共役作用は <InlineMath math="\varphi" /> で与えられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 結合律：<InlineMath math="\varphi_h" /> は準同型で、<InlineMath math="\varphi" /> も準同型なので <InlineMath math="\varphi_h \circ \varphi_{h'} = \varphi_{hh'}" /> である。よって</p>
                <BlockMath math="\begin{aligned} &((n, h)(n', h'))(n'', h'') \\ &= (n\varphi_h(n')\varphi_{hh'}(n''),\ hh'h''), \\ &(n, h)((n', h')(n'', h'')) \\ &= (n\varphi_h(n')\varphi_h(\varphi_{h'}(n'')),\ hh'h'') \end{aligned}" />
                <p>であり、両者は等しい。<InlineMath math="\varphi_e = \mathrm{id}" /> と <InlineMath math="\varphi_h(e) = e" /> より <InlineMath math="(e, e)" /> は単位元である。逆元については</p>
                <BlockMath math="\begin{aligned} &(n, h)(\varphi_{h^{-1}}(n^{-1}), h^{-1}) \\ &= (n\,\varphi_h\varphi_{h^{-1}}(n^{-1}),\ e) = (e, e) \end{aligned}" />
                <p>であり、逆順の積も <InlineMath math="(\varphi_{h^{-1}}(n^{-1})\varphi_{h^{-1}}(n),\ e) = (\varphi_{h^{-1}}(e), e) = (e, e)" /> となる。</p>
                <p className="mt-4">(2) 射影 <InlineMath math="p : G \to H" />、<InlineMath math="(n, h) \mapsto h" /> は積の第 2 成分が <InlineMath math="hh'" /> であることから準同型であり、全射で、核は <InlineMath math="\bar{N}" /> である。よって <InlineMath math="\bar{N}" /> は正規部分群で、第一同型定理（2-8 群論I の Theorem 6.1-1）より <InlineMath math="G/\bar{N} \cong H" /> である。<InlineMath math="(n, e)(n', e) = (nn', e)" /> と <InlineMath math="(e, h)(e, h') = (e, hh')" /> から、<InlineMath math="n \mapsto (n, e)" />、<InlineMath math="h \mapsto (e, h)" /> はそれぞれ <InlineMath math="\bar{N}" />、<InlineMath math="\bar{H}" /> への同型である。</p>
                <p className="mt-4">(3) <InlineMath math="(e, h)(n, e) = (\varphi_h(n), h)" /> であり、これに <InlineMath math="(e, h)^{-1} = (e, h^{-1})" /> を右からかけると <InlineMath math="(\varphi_h(n)\varphi_h(e), e) = (\varphi_h(n), e)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                自明でない作用を選べば、可換な群どうしから非可換な群が作れます。
            </p>

            <ContentBox type="example" title="Example 4.2-2 (位数 21 の非可換群)">
                <p><InlineMath math="2^3 = 8 \equiv 1 \pmod 7" /> なので、<InlineMath math="c \in \mathbb{Z}/3\mathbb{Z}" /> に対して <InlineMath math="\varphi_c(x) = 2^c x" /> は <InlineMath math="\mathbb{Z}/7\mathbb{Z}" /> の自己同型として矛盾なく定まり、<InlineMath math="\varphi_{c + c'} = \varphi_c \circ \varphi_{c'}" /> を満たす。半直積 <InlineMath math="G = \mathbb{Z}/7\mathbb{Z} \rtimes_\varphi \mathbb{Z}/3\mathbb{Z}" /> は位数 21 の群である。</p>
                <BlockMath math="\begin{aligned} (1, 0)(0, 1) &= (1 + \varphi_0(0),\ 1) = (1, 1), \\ (0, 1)(1, 0) &= (0 + \varphi_1(1),\ 1) = (2, 1) \end{aligned}" />
                <p>なので <InlineMath math="G" /> は非可換である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">内部半直積</h2>

            <p className="leading-relaxed">
                内部直積の定義で、片方の部分群の正規性を外したものを考えます。
            </p>

            <ContentBox type="definition" title="Definition 4.2-2 (内部半直積)">
                <p>群 <InlineMath math="G" /> の正規部分群 <InlineMath math="N" /> と部分群 <InlineMath math="H" /> が</p>
                <BlockMath math="N \cap H = \{e\}, \qquad NH = G" />
                <p>を満たすとき、<InlineMath math="G" /> は <InlineMath math="N" /> と <InlineMath math="H" /> の内部半直積であるという。このとき <InlineMath math="H" /> を <InlineMath math="N" /> の補群（complement）ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-3 (対称群と二面体群)">
                <p>(1) <InlineMath math="n \geq 2" /> とする。<InlineMath math="A_n" /> は指数 2 の部分群なので正規である（2-8 群論I の Proposition 3.4-2）。<InlineMath math="H = \{e, (1\,2)\}" /> とすると、<InlineMath math="(1\,2)" /> は奇置換なので <InlineMath math="A_n \cap H = \{e\}" /> であり、<InlineMath math="|A_nH| = (n!/2) \times 2 = n!" /> より <InlineMath math="A_nH = S_n" /> である。よって <InlineMath math="S_n" /> は <InlineMath math="A_n" /> と <InlineMath math="H" /> の内部半直積である。</p>
                <p>(2) <InlineMath math="n \geq 3" /> とする。<InlineMath math="D_n" /> の回転の部分群 <InlineMath math="\langle r \rangle" /> は指数 2 で正規である。鏡映 <InlineMath math="s" /> は回転でないので <InlineMath math="\langle r \rangle \cap \langle s \rangle = \{e\}" /> であり、<InlineMath math="|\langle r \rangle\langle s \rangle| = 2n" /> より <InlineMath math="D_n = \langle r \rangle\langle s \rangle" /> である。よって <InlineMath math="D_n" /> は <InlineMath math="\langle r \rangle" /> と <InlineMath math="\langle s \rangle" /> の内部半直積である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                内部直積が外部直積と同型だったように、内部半直積は外部半直積と同型になります。作用 <InlineMath math="\varphi" /> には、<InlineMath math="H" /> による <InlineMath math="N" /> の共役を使います。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (内部半直積と外部半直積)">
                <p><InlineMath math="G" /> が正規部分群 <InlineMath math="N" /> と部分群 <InlineMath math="H" /> の内部半直積であるとする。<InlineMath math="h \in H" /> に共役 <InlineMath math="\varphi_h(n) = hnh^{-1}" /> を対応させる準同型 <InlineMath math="\varphi : H \to \mathrm{Aut}(N)" /> について、写像</p>
                <BlockMath math="\mu : N \rtimes_\varphi H \to G, \quad (n, h) \mapsto nh" />
                <p>は群の同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N" /> は正規なので <InlineMath math="hnh^{-1} \in N" /> であり、<InlineMath math="\varphi_h" /> は <InlineMath math="N" /> の自己同型で、<InlineMath math="\varphi_{hh'} = \varphi_h \circ \varphi_{h'}" /> が成り立つ。準同型であること：</p>
                <BlockMath math="\begin{aligned} \mu(n, h)\,\mu(n', h') &= nhn'h' \\ &= n(hn'h^{-1})\,hh' \\ &= \mu(n\varphi_h(n'),\ hh') \end{aligned}" />
                <p>である。単射であること：<InlineMath math="nh = e" /> なら <InlineMath math="n = h^{-1} \in N \cap H = \{e\}" /> なので、核は自明である。全射であること：<InlineMath math="NH = G" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="H" /> の元が <InlineMath math="N" /> の元と可換なら <InlineMath math="\varphi" /> は自明になり、定理は Theorem 4.1-1 に戻ります。半直積が自然に現れる例として、有限体上のアフィン変換を見ます。
            </p>

            <ContentBox type="example" title="Example 4.2-4 (アフィン変換群)">
                <p>素数 <InlineMath math="p" /> について、<InlineMath math="a \in \mathbb{F}_p^\times" />、<InlineMath math="b \in \mathbb{F}_p" /> に対する変換 <InlineMath math="f_{a,b}(x) = ax + b" /> 全体を <InlineMath math="\mathrm{Aff}(\mathbb{F}_p)" /> とする。合成は</p>
                <BlockMath math="f_{a,b} \circ f_{a',b'}(x) = aa'x + (ab' + b)" />
                <p>なので <InlineMath math="f_{a,b} \circ f_{a',b'} = f_{aa',\,b + ab'}" /> である。<InlineMath math="\varphi_a(b) = ab" /> による半直積 <InlineMath math="\mathbb{F}_p \rtimes_\varphi \mathbb{F}_p^\times" /> の積は <InlineMath math="(b, a)(b', a') = (b + ab', aa')" /> なので、<InlineMath math="f_{a,b} \mapsto (b, a)" /> は同型である。よって <InlineMath math="|\mathrm{Aff}(\mathbb{F}_p)| = p(p - 1)" /> であり、平行移動 <InlineMath math="\{f_{1,b}\}" /> が正規部分群、<InlineMath math="\{f_{a,0}\}" /> がその補群である。<InlineMath math="p = 3" /> のときは位数 6 の非可換群で、<InlineMath math="S_3" /> と同型である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                すべての群が、真部分群どうしの半直積に分解できるわけではありません。
            </p>

            <ContentBox type="remark" title="半直積に分解できない群">
                <p>四元数群 <InlineMath math="Q_8" /> の <InlineMath math="\{1\}" /> でない部分群は、すべて <InlineMath math="-1" /> を含みます（Example 4.1-4 (3)）。よって <InlineMath math="N \cap H = \{1\}" /> となる部分群の組では、どちらかが <InlineMath math="\{1\}" /> であり、<InlineMath math="Q_8" /> は真部分群どうしの半直積として書けません。一方、<InlineMath math="Q_8" /> は正規部分群 <InlineMath math="\{\pm 1\}" /> と、その商 <InlineMath math="Q_8/\{\pm 1\} \cong V_4" /> から「組み立てられて」います。このような、半直積では捉えられない組み立て方を扱うのが、§4.4 の群の拡大です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「半直積」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「位数<InlineMath math="pq" />の群の分類」を扱います。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>準同型 <InlineMath math="\varphi : H \to \mathrm{Aut}(N)" /> から、積 <InlineMath math="(n, h)(n', h') = (n\varphi_h(n'), hh')" /> で半直積 <InlineMath math="N \rtimes_\varphi H" /> が作られる。</li>
                    <li>半直積では <InlineMath math="N" /> が正規部分群、<InlineMath math="H" /> が部分群であり、<InlineMath math="H" /> の共役作用が <InlineMath math="\varphi" /> になる。</li>
                    <li>正規部分群 <InlineMath math="N" /> と部分群 <InlineMath math="H" /> が <InlineMath math="N \cap H = \{e\}" />、<InlineMath math="NH = G" /> を満たせば、<InlineMath math="G \cong N \rtimes H" /> である。<InlineMath math="D_n" />、<InlineMath math="S_n" />、アフィン変換群が例である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
