import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MonadsFromAdjunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節のモナドの例は、実はどれも随伴から生まれています。随伴 <InlineMath math="F \dashv G" /> があると、合成 <InlineMath math="GF" /> は片方の圏の自己関手になり、単位と余単位がモナドの構造を与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">随伴からモナドを作る</h2>
            <p className="leading-relaxed"><InlineMath math="F" /> で自由な代数系を作り、<InlineMath math="G" /> で台集合に戻る。この往復が自己関手 <InlineMath math="T = GF" /> です。たとえば、<InlineMath math="F" /> を自由モノイドを作る関手、<InlineMath math="G" /> を忘却関手とすると、<InlineMath math="TA" /> は、<InlineMath math="A" /> の元の有限列の全体を集合とみなしたものです。これは、Example 7.1-2 の列のモナドと同じ集合です。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (随伴の定めるモナド)">
                <p>随伴 <InlineMath math="F \dashv G" />（<InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" />）の単位を <InlineMath math="\eta" />、余単位を <InlineMath math="\varepsilon" /> とする。<InlineMath math="T = GF" /> と次の <InlineMath math="\mu" /> により、<InlineMath math="(T, \eta, \mu)" /> は <InlineMath math="\mathcal{C}" /> の上のモナドになる。</p>
                <BlockMath math="\mu_A = G \varepsilon_{F A} \colon G F G F A \to G F A" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mu = G \varepsilon F" /> は、自然変換のウィスカリングなので自然である。</p>
                <p>単位律。<InlineMath math="\mu_A\, T \eta_A = G(\varepsilon_{FA}\, F \eta_A) = G(\mathrm{id}_{FA})" /> である。また <InlineMath math="\mu_A\, \eta_{TA} = G \varepsilon_{FA}\, \eta_{GFA} = \mathrm{id}_{GFA}" /> である。それぞれ第1、第2の三角恒等式（Theorem 6.1-1）を使った。</p>
                <p>結合律。射 <InlineMath math="\varepsilon_{FA} \colon FGFA \to FA" /> についての <InlineMath math="\varepsilon" /> の自然性は次のとおりである。</p>
                <BlockMath math="\varepsilon_{FA} \circ F G \varepsilon_{FA} = \varepsilon_{FA} \circ \varepsilon_{F G F A}" />
                <p>両辺に <InlineMath math="G" /> を施すと、左辺は <InlineMath math="\mu_A\, T \mu_A" />、右辺は <InlineMath math="\mu_A\, \mu_{TA}" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">証明で使ったのは、三角恒等式と <InlineMath math="\varepsilon" /> の自然性だけです。単位律は三角恒等式、結合律は自然性に対応しています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">例の確認</h2>
            <p className="leading-relaxed">Example 7.1-2 の列のモナドが、随伴から得られることを確かめます。自由モノイドと忘却関手の随伴をつくり、その単位と、余単位から作った <InlineMath math="\mu" /> が、列の場合の <InlineMath math="\eta" /> と <InlineMath math="\mu" /> に一致することを見ます。</p>

            <ContentBox type="example" title="Example 7.2-1 (自由モノイド)">
                <p><InlineMath math="\mathbf{Mon}" /> をモノイドと準同型の圏、<InlineMath math="U \colon \mathbf{Mon} \to \mathbf{Set}" /> を忘却関手とする。有限列の全体 <InlineMath math="A^{\ast}" /> は、列の連結を積、空列を単位元とするモノイドであり、<InlineMath math="U" /> の左随伴の値である。写像 <InlineMath math="g \colon A \to U M" /> は、<InlineMath math="(a_1, \dots, a_n) \mapsto g(a_1) \cdots g(a_n)" /> にただ一通りに拡張されるからである。余単位 <InlineMath math="\varepsilon_M" /> は、<InlineMath math="M" /> の元の列を <InlineMath math="M" /> の中で掛け合わせる写像である。<InlineMath math="M = A^{\ast}" /> とすると、<InlineMath math="\mu_A = U \varepsilon_{A^{\ast}}" /> は列の連結になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-2 (自由ベクトル空間)">
                <p>随伴 <InlineMath math="k^{(-)} \dashv U" /> のモナドは、<InlineMath math="T S" /> が <InlineMath math="S" /> の元の形式的な一次結合の全体である。<InlineMath math="\eta_S(s) = s" /> であり、<InlineMath math="\mu_S" /> は「一次結合の一次結合」を分配法則で展開する写像である。たとえば <InlineMath math="u = s + t" />、<InlineMath math="v = s - t" /> のとき、次のようになる。</p>
                <BlockMath math="\mu_S(2 [u] + [v]) = 3 s + t" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-3 (ガロア接続の閉包)">
                <p>ガロア接続 <InlineMath math="(f, g)" /> のモナドは、閉包作用素 <InlineMath math="g f" /> である。体の拡大のガロア対応（体論）では、中間体や部分群を2回対応させる操作がこれにあたり、ガロア拡大では恒等写像になる。</p>
            </ContentBox>
            <p className="leading-relaxed">異なる随伴が、同じモナドを与えることもあります。たとえば、<InlineMath math="\mathcal{D}" /> を、<InlineMath math="FA" /> の形の対象からなる充満部分圏に取り替えても、<InlineMath math="GF" /> は変わりません。では、与えられたモナドは、すべて随伴から得られるのでしょうか。</p>

            <ContentBox type="example" title="Example 7.2-4 (モノイドの作用)">
                <p><InlineMath math="M" /> 集合と <InlineMath math="M" /> 写像の圏から <InlineMath math="\mathbf{Set}" /> への忘却関手は、左随伴 <InlineMath math="A \mapsto M \times A" /> をもつ。ここで <InlineMath math="M" /> は第1成分に左から作用する。写像 <InlineMath math="g \colon A \to X" /> は <InlineMath math="(m, a) \mapsto m \cdot g(a)" /> に拡張されるからである。得られるモナドは Example 7.1-3 である。</p>
            </ContentBox>
            <p className="leading-relaxed">この例のように、モナドの「代数」にあたる圏を作れば、随伴を復元できます。次節でこれを一般に行います。</p>

            <ContentBox type="remark" title="随伴からモナドへの対応で失われるもの">
                <p><InlineMath math="T = GF" /> だけを見ると、途中で経由した圏 <InlineMath math="\mathcal{D}" /> は見えなくなります。それでも、代数系の場合には、<InlineMath math="T" /> から <InlineMath math="\mathcal{D}" /> が復元できることが多いです。群や環やベクトル空間は、いずれも集合の上のモナドから復元されます。一方、位相空間の忘却関手から得られるモナドは恒等関手であり、位相の情報は残りません。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、モナドから2つの圏を構成します。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>随伴 <InlineMath math="F \dashv G" /> は、モナド <InlineMath math="(GF, \eta, G \varepsilon F)" /> を定める。</li>
                    <li>単位律は三角恒等式、結合律は余単位の自然性から従う。</li>
                    <li>自由モノイドの随伴は列のモナドを与える。</li>
                    <li>順序の随伴は閉包作用素を与える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
